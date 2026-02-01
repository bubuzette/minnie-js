// addUser, deleteUser, status, set, card, deleteCard
const { con } = require("../database.js");
const Discord = require("discord.js");
const { send_message, read_file, error_message, get_cmd_target } = require("./utils/utils.js");

exports.run = async (msg, content) => {
    let target_id = await get_cmd_target(msg, content);
    let user_id = target_id + msg.guild.id;
    if (!user_id) return;
    let find_card = `SELECT * FROM card WHERE card_id = '${user_id}';`
    con.query(find_card,
        async (err, result) => {
          if (err) {
            await error_message(msg);
            return;
          }
          let set_default = `INSERT INTO card(card_id, card_name, card_age, card_gender, card_codename, card_song, card_rank, card_quirk, card_job, card_objective, card_family, card_clan, card_color, card_appearance) VALUES (${user_id}, ${"'N/A', ".repeat(11)} '#000000', 'https://va11hallablog.wordpress.com/wp-content/uploads/2017/05/dorothy.jpg?w=748');`
          if (result.length == 0) {
            con.query(set_default,
              async (err, result) => {
                if (err) {
                  console.log(err);
                  await error_message(msg);
                  return;
                }
            });
            await send_message("Você ainda não tinha um card, mas fiz um pra você! Use \`m!card\` novamente para ver.", msg, 'check');
            return;
          }

          ["@", "<", ">", target_id].forEach((x) => (content = content.replace(x, "")));

          content = content.trim().split(" ");
          if (content[0] != '' && content.length < 2) {
            await send_message("Insira a quantidade correta de valores!", msg, 'error');
            return;
          }

          if (content[0] != '' && content.length > 1) {
            content = [content[0], content.slice(1).join(" ")];
            let attributes = ["name","age","gender","codename","song","family", "rank","quirk","clan"];
            let attribute = attributes[parseInt(content[0]) - 1];
            if (!isNaN(content[0])) {
              let set_num_key = `UPDATE card SET card_${attribute} = ? WHERE card_id = '${user_id}'`;
              con.query(set_num_key, [content[1]], (err, result) => {
                if (err) throw err;
              });
              await send_message(`O campo \`${attribute}\` foi alterado.`, msg, 'check');
              return;
            }
            attribute = content[0] == "A" ? "job" : content[0] == "B" ? "objective" : content[0] == "C" ? "appearance" : content[0] == "D" ? "color" : "no";
            if (attribute == "no") {
              await send_message("Insira um dos valores do card!", msg, 'error');
              return;
            }
            let set_key = `UPDATE card SET card_${attribute} = ? WHERE card_id = '${user_id}';`;
            con.query(set_key, [content[1]], (err, result) => {
              if (err) throw err;
            });
            await send_message(`O campo \`${attribute}\` foi alterado.`, msg, 'check');
            return;
          }
          let message_template = read_file("./templates/card_template.txt");
          let values = {
            "NAME"          : result[0].card_name,
            "AGE"           : result[0].card_age,
            "GENDER"        : result[0].card_gender,
            "CODENAME"      : result[0].card_codename,
            "SONG"          : result[0].card_song,
            "RANK"          : result[0].card_rank,
            "QUIRK"         : result[0].card_quirk,
            "JOB"           : result[0].card_job,
            "OBJECTIVE"     : result[0].card_objective,
            "FAMILY"        : result[0].card_family,
            "CLAN"          : result[0].card_clan
          }
          const regex = new RegExp("{{(NAME|AGE|GENDER|CODENAME|SONG|RANK|QUIRK|JOB|OBJECTIVE|FAMILY|CLAN)}}", "g");
          const description = message_template.replace(regex, (_, key) => values[key]);
          con.query(find_card,
            async (err, result) => {
                if (err) throw err;
                const embed = new Discord.EmbedBuilder()
                .setColor(result[0].card_color)
                .setDescription(description)
                .setFooter({ text: "Use 'm!card [símbolo]' para editar" })
                .setImage(result[0].card_appearance);
                if (embed.data.description.length > 2000) {
                  await msg.reply("[ :x: ] A mensagem excedeu 2 mil caracteres!");
                  return;
                }
                await msg.channel.send({ embeds: [embed] });
              }
              )
            }
      );
}