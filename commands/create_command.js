const { send_message, error_message } = require("./utils/utils.js");
const { con } = require("../database.js");

exports.run = async (msg, content) => {
    // m!criarcomando <nome> <conteudo>
    let content_params = content.split(" ");
    let command_name = content_params[0];
    let command_content = content_params.slice(1).join(" ");
    let regex = /[^a-zA-Z0-9_-]/g;
    if (command_name.match(regex)) {
      await send_message("Não coloque caracteres especiais além de \`-\` ou \`_\` no nome do comando.", msg, 'error');
      return;
    }
    if (content_params.length < 2) return await send_message("Insira os dados no formato correto!", msg, 'error');
    if (command_content.length > 2000) return await send_message("A mensagem não pode exceder 2000 caracteres...", msg, 'error');

    let select_command = `SELECT * FROM custom_commands WHERE command_name = ? AND id_server = ?`;
    con.query(select_command, [command_name, msg.guild.id], async (err, result) => {
      if (err) {
        console.log(err);
        await error_message(msg);
        return;
      }
      if (result.length > 0) return await send_message("Já existe um comando com esse nome...", msg, 'error');

      let insert_command = `INSERT INTO custom_commands (id_creator, command_name, content, id_server) VALUES(?,?,?,?)`;
      con.query(insert_command, [msg.author.id, command_name, command_content, msg.guild.id], async (err, result) => {
        if (err) {
          console.log(err);
          await error_message(msg);
          return;
        }

        await send_message("Comando criado com sucesso!", msg, 'check');
      });
    })
}