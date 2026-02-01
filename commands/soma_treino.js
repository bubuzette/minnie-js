const { con } = require("../database.js");
const { send_message, read_file, write_file, error_message } = require("./utils/utils.js");

const treino_data_path = './data/soma_treino.json'

exports.run = async (msg, content) => {
  let treino_json = JSON.parse(read_file(treino_data_path));
  let treino_array = Object.values(treino_json[0])[0];
  if (treino_array.length > 0) {
    // [bot_message.id, user_id + guild_id, msg.channel.id, msg.author.id]
    if (treino_array[0] == msg.author.id + msg.guild.id && treino_array[1] == msg.channel.id && treino_array[2] == msg.author.id) {
      if (content.toLowerCase().includes("sim")) {
          let query = `UPDATE user SET user_hp = user_hp + ? WHERE user_id = ${msg.author.id + msg.guild.id}`
          con.query(query, [treino_array[3]], async (err, result) => {
            if (err) {
              await error_message(msg);
              return;
            }
          })
          query = `UPDATE user SET user_str = user_str + ? WHERE user_id = ${msg.author.id + msg.guild.id}`
          con.query(query, [treino_array[4]], async (err, result) => {
            if (err) {
              await error_message(msg);
              return;
            }
          })
          query = `UPDATE user SET user_technique = user_technique + ? WHERE user_id = ${msg.author.id + msg.guild.id}`
          con.query(query, [treino_array[5]], async (err, result) => {
            if (err) {
              await error_message(msg);
              return;
            }
          })
        await send_message("Status atualizados!", msg, 'check');
      }
      treino_array = []
      write_file(treino_data_path, JSON.stringify([{"soma_treino" : treino_array}]))
      return;
    }
  }
  try {
    let args = content.split(" ");
    if (msg.author.bot) return;

    const dataStr = args[0];

    if (!dataStr) {
      return msg.reply(
        "[ ❌ ] Informe a data no formato DD/MM/AAAA\nExemplo: m!somatreino 09/11/2001"
      );
    }

    const dataRegex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!dataRegex.test(dataStr)) {
      return msg.reply(
        "[ ❌ ] Data inválida! Use o formato DD/MM/AAAA\nExemplo: 09/11/2001"
      );
    }

    const [dia, mes, ano] = dataStr.split("/").map(Number);
    const dataInicial = new Date(ano, mes - 1, dia);
    const user = msg.author.id;

    if (isNaN(dataInicial)) {
      return msg.reply("[ ❌ ] Data inválida.");
    }

    const canal = msg.channel;
    let ultimaMensagemId = null;
    let continuar = true;

    let totalVida = 0;
    let totalPoder = 0;
    let totalTecnica = 0;

    const regexVida = /Vida ganha\s*:\**\s*\+([\d.]+)/gi;
    const regexPoder = /Poder ganho\s*:\**\s*\+([\d.]+)/gi;
    const regexTecnica = /Pontos de tecnica\s*:\**\s*\+(\d+)/gi;

    while (continuar) {
      const mensagens = await canal.messages.fetch({
        limit: 100,
        before: ultimaMensagemId
      });
      if (mensagens.size === 0) break;

      for (const msg of mensagens.values()) {
        if (msg.mentions.users.size <= 0) continue;
        if (!(msg.mentions.users.first().id == user)) continue;
        if (msg.createdAt < dataInicial) {
          continuar = false;
          break;
        }

        const texto = msg.content;

        regexVida.lastIndex = 0;
        regexPoder.lastIndex = 0;
        regexTecnica.lastIndex = 0;

        let match;

        while ((match = regexVida.exec(texto)) !== null) {
          totalVida += Number(match[1].replace(".", ""));
        }

        while ((match = regexPoder.exec(texto)) !== null) {
          totalPoder += Number(match[1].replace(".", ""));
        }

        while ((match = regexTecnica.exec(texto)) !== null) {
          totalTecnica += Number(match[1]);
        }
      }

      ultimaMensagemId = mensagens.last().id;
    }

    await msg.reply(
      `\`\`\`xml\n< Status totais desde ${dataStr} >\n\`\`\`\n` +
      `> \`❤️ Vida\`   : +**\`${totalVida.toLocaleString("pt-BR")}\`**\n` +
      `> \`🔥 Poder\`  : +**\`${totalPoder.toLocaleString("pt-BR")}\`**\n` +
      `> \`☄️ Técnica\` : +**\`${totalTecnica}\`**` +
      `\n> *Quer que eu adicione aos seus status atuais? (se sim, responda com "Sim")*`
    );

    treino_array = [msg.author.id + msg.guild.id, msg.channel.id, msg.author.id, totalVida, totalPoder, totalTecnica]
    write_file(treino_data_path, JSON.stringify([{"soma_treino" : treino_array}]))

  } catch (err) {
    console.error("ERRO NO m!somatreino:", err);
    msg.reply("[ ❌ ] Ocorreu um erro ao processar o comando.");
  }
};