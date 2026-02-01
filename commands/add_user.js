const { con } = require("../database.js");
const { send_message, read_file, write_file, error_message } = require("./utils/utils.js");

const register_data_path = './data/register_user.json'

exports.run = async (msg, content) => {
  let register_json = JSON.parse(read_file(register_data_path));
  let register_array = Object.values(register_json[0])[0];

  if (register_array.length > 0) {
      await send_message("Já tem alguém usando esse comando. Por favor, aguarde...", msg, 'error');
      return;
  }
  let user_id = content;
  let guild_id = msg.guild.id;
  if (user_id === "") {
    await send_message("Mencione alguém no modelo correto!", msg, 'error');
    return;
  }
  if (user_id.includes("@"))
    ["@", "<", ">"].forEach((x) => {user_id = user_id.replace(x, "")});
  else
    user_id = msg.author.id;

  con.query(`SELECT user_id FROM user WHERE user_id = '${user_id + guild_id}';`, async (err, result) => {
      if (err) {
        await error_message(msg);
        return;
      }

      if (result.length > 0) {
        await send_message("Você já está no meu banco de dados, bobinho...", msg, 'error');
        return;
      }
      let bot_message = await send_message("Vamos adicionar o usuário! Primeiramente, insira o nome.", msg, 'think');
      register_array = [bot_message.id, user_id + guild_id, msg.channel.id, 1, [], msg.author.id];
      write_file(register_data_path, JSON.stringify([{"register" : register_array}]))
    }
  );
}