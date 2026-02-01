const { con } = require("../database.js");
const Discord = require("discord.js");
const { send_message, read_file, error_message, get_cmd_target } = require("./utils/utils.js");

exports.run = async (msg, content) => {
    let display_str_level, display_vel_level, display_control;
    let id = await get_cmd_target(msg, content) + msg.guild.id;
    con.query(
      `SELECT * FROM user WHERE user_id = '${id}';`,
      async (err, result) => {
        if (err) {
          console.log(err);
          await error_message(msg);
          return;
        }
        if (result.length <= 0) {
          await send_message("Você não está no meu banco de dados, bobinho...", msg, 'error');
          return;
        }
        
        let message_template = read_file("./templates/status_template.txt");
        let max_damage = parseInt(20000 + (result[0].user_str/100000)*15000);
        let values = {
          "HP"         : result[0].user_hp.toLocaleString("pt-BR"),
          "STR"        : result[0].user_str.toLocaleString("pt-BR"),
          "HABS"       : result[0].user_habs.toLocaleString("pt-BR"),
          "SLOTS"      : result[0].user_slots.toLocaleString("pt-BR"),
          "REPUTATION" : result[0].user_reputation,
          "TECHNIQUE"  : result[0].user_technique,
          "MAX_DAMAGE" : max_damage.toLocaleString("pt-BR"),
          "COMBAT"     : result[0].user_combat,
          "FIGHT_STYLE": result[0].user_fight_style
        }
        const regex = new RegExp("{{(HP|STR|STAMINA|CONTROL|PTS|HABS|SLOTS|REPUTATION|TECHNIQUE|MAX_DAMAGE|COMBAT|FIGHT_STYLE)}}", "g");
        const description = message_template.replace(regex, (_, key) => values[key]);
        const embed = new Discord.EmbedBuilder()
                      .setColor(result[0].user_color)
                      .setDescription(description)
                      .setImage(result[0].user_image)
                      .setTimestamp(msg.createdTimestamp);
            
        if (embed.data.description.length > 2000) {
          await msg.reply("[ :x: ] A mensagem excedeu 2 mil caracteres!");
          return;
        }
        await msg.channel.send({ embeds: [embed] });
        }
      );
}