const Discord = require("discord.js");

const client = new Discord.Client({
  intents: Object.keys(Discord.GatewayIntentBits).map((a) => {
    return Discord.GatewayIntentBits[a];
  }),
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;
  try {
    let module = require(`./slash_commands/${interaction.commandName}.js`)
    module.run(interaction);
  } catch {}
  
});

module.exports = client;