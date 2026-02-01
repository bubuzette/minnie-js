const { con } = require("../database.js");
const { send_message, error_message } = require("./utils/utils.js");
exports.run = async (msg) => {
  let query = `SELECT command_name FROM custom_commands WHERE id_server = ?`
  con.query(query, [msg.guild.id], async (err, result) => {
      if (err) {
          console.log(err);
          await error_message(msg);
          return;
      }
      let message = ["```xml\n< Lista de custom commands >\n```\n"]
      if (result.length == 0) {
        message.push("> *Opa, não tem nenhum comando aqui. Use **`m!criarcomando`** para criar.*")
      }
      for (command of result) {
        message.push(`> \`${command.command_name}\`\n`)
      }
      await send_message(message.join(""), msg);
  })
}