const { con } = require("../database.js");
const { error_message } = require("./utils/utils.js");

exports.run = async (msg, command_name) => {
  let regex = /[^a-zA-Z0-9-_]/g;
  command_name = command_name.replace(regex, "");
  let select_command = `SELECT command_name FROM custom_commands WHERE command_name = ? AND id_server = ?`;
  
  try {
    const result = await new Promise((resolve, reject) => {
      con.query(select_command, [command_name, msg.guild.id], (err, results) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(results);
      });
    });

    if (result.length > 0) return result[0]; // Retorna o primeiro resultado encontrado
    else return;
    
  } catch (err) {
    console.error("Erro ao buscar comando customizado:", err);
    await error_message(msg);
    return;
  }
};