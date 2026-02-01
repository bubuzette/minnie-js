const client = require('./client.js');

require("dotenv").config();
const { ActivityType, SlashCommandBuilder } = require('discord.js');

const { has_prefix, read_file } = require('./commands/utils/utils.js');
const { check_mention, set_activity } = require("./utils.js");
const { execute_command } = require("./execute_command.js")

async function registrarComandos() {

  const commands = [
    new SlashCommandBuilder()
    .setName('lutador-add')
    .setDescription('Adiciona um novo lutador à luta')
    .addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true))
    .addStringOption(opt => opt.setName('name').setDescription('Nome do lutador').setRequired(true))
    .addIntegerOption(opt => opt.setName('hp').setDescription('Pontos de vida').setRequired(true))
    .addIntegerOption(opt => opt.setName('str').setDescription('Força do lutador').setRequired(true))
    .addStringOption(opt => opt.setName('hpemoji').setDescription('Emoji da vida').setRequired(false))
    .addStringOption(opt => opt.setName('stremoji').setDescription('Emoji da força').setRequired(false))
    .addStringOption(opt => opt.setName('dmg').setDescription('Dano do lutador (opcional)').setRequired(false))
    .addStringOption(opt => opt.setName('dmgemoji').setDescription('Emoji do dano (opcional)').setRequired(false))
    .addStringOption(opt => opt.setName('res').setDescription('Resistência do lutador (opcional)').setRequired(false))
    .addStringOption(opt => opt.setName('resemoji').setDescription('Emoji da resistência (opcional)').setRequired(false)),

    new SlashCommandBuilder()
    .setName('lutador-remover')
    .setDescription('Remove o lutador de uma luta')
    .addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true))
    .addStringOption(opt => opt.setName('name').setDescription('Nome do lutador').setRequired(true)),
  
    new SlashCommandBuilder()
    .setName('luta-criar')
    .setDescription('Cria uma nota luta')
    .addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true)),
  
    new SlashCommandBuilder()
    .setName('luta-alterar')
    .setDescription('Altera os atributos de um lutador')
    .addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true))
    .addStringOption(opt => opt.setName('name').setDescription('Nome ou ID do lutador').setRequired(true))
    .addStringOption(opt => opt.setName('status').setDescription('O status a ser alterado')
                     .addChoices({ name : "Vida", value : "hp"}, { name : "Força", value : "str" }, { name : "Dano", value : "dmg" }, { name : "Resis", value : "res" })
                     .setRequired(true))
    .addStringOption(opt => opt.setName('value').setDescription('O valor a ser adicionado (ou alterado no dano ou resis)').setRequired(true))
    .addStringOption(opt => opt.setName('show').setDescription('Mostrar luta depois de alterar? (opcional)')
                     .addChoices({ name : "Sim", value : "sim"},{name : "Não", value : "nao"})
    .setRequired(false))
    .addStringOption(opt => opt.setName('emoji').setDescription('Mudar o emoji do status (opcional)').setRequired(false)),

    new SlashCommandBuilder()
    .setName('luta-mostrar')
    .setDescription('Mostra uma luta que está acontecendo')
    .addStringOption(opt => opt.setName('fight-name').setDescription("Nome da luta").setRequired(true)),

    new SlashCommandBuilder()
    .setName('luta-apagar')
    .setDescription('Apaga uma luta')
    .addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true)),

    new SlashCommandBuilder()
    .setName('lutas-mostrar')
    .setDescription('Mostra todas as lutas acontecendo agora'),

    new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('desmutar o bubu')
  ]
  for (let command of commands) {
    await client.application.commands.create(command);
  }
  console.log("Comandos criados com sucesso!");
}

client.on("clientReady", () => {
  console.log(`Cheguei hehe, ${client.user.tag}`);
  //set_activity();
});

client.once("clientReady", async () => {
  client.user.setPresence({
    activities: [{ 
      name: 'a Moon solando',
      type: ActivityType.Watching }],
    status: 'dnd'
  });
  await registrarComandos();
});

const cooldowns = new Map();

client.on("messageCreate", async (msg) => {
  check_mention(msg);
  let register_json = JSON.parse(read_file('./data/register_user.json'));
  let register_array = Object.values(register_json[0])[0];
  let register_module = require("./commands/register_user.js");
  // [bot_message.id, cmdUserID, msg.channel.id, 1, [], idUsingCommand];
  if (register_array.length > 0 && msg.channel.id == register_array[2] && msg.author.id == register_array[5]) {
    //se tem alguém sendo registrado, se o canal é o mesmo do canal da registragem e se o id do autor é o mesmo id da array
    await register_module.run(msg);
  }
  let treino_json = JSON.parse(read_file('./data/soma_treino.json'));
  let treino_array = Object.values(treino_json[0])[0];
  let treino_module = require("./commands/soma_treino.js");
  if (treino_array.length > 0 && msg.channel.id == treino_array[1] && msg.author.id == treino_array[2]) {
    console.log(msg.content);
    await treino_module.run(msg, msg.content);
  }
  if (msg.author.bot || (!msg.content.startsWith(process.env.PREFIX) && !msg.content.startsWith(process.env.CUSTOM_PREFIX))) return;
  const cooldown = 1000;
  const user_id = msg.author.id;

  // Verifica se o usuário já usou o comando recentemente
  if (!msg.content.startsWith(process.env.CUSTOM_PREFIX)){
    if (cooldowns.has(user_id)) {
      const lastUsed = cooldowns.get(user_id);
      const timePassed = Date.now() - lastUsed;
  
      if (timePassed < cooldown) {
        const remainingTime = ((cooldown - timePassed) / 1000).toFixed(1);
        return msg.reply(`[ ⏳ ] Aguarde ${remainingTime}s antes de usar outro comando!`)
               .then(msg => setTimeout(() => msg.delete().catch(() => {}), 5000));
      }
    }
    cooldowns.set(user_id, Date.now());
  }

  if (msg.content.includes("m!")) {
    let command = msg.content.replace("m!", "");
    execute_command(msg, command);
  } else {
    let command = msg.content.replace("!", "");
    let custom_module = require("./commands/execute_custom.js");
    //custom_module.run(msg, command.split(" ")[0].toLowerCase());
  }
});

client.login(process.env.TOKEN);

module.exports = client;