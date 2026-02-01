const { con } = require("../database.js");
const { is_adm, send_message, error_message, get_cmd_target } = require("./utils/utils.js");

exports.run = async (msg, content) => {
    // m!deleteUser <@434726188263538698>
    let id;
    if (!is_adm(msg)) {
      await send_message("Você não tem permissão para usar esse comando!", msg, 'error');
      return;
    }

    id = await get_cmd_target(msg, content) + msg.guild.id;
    let query = `SELECT * FROM user WHERE user_id = ?;`
    con.query(query, [id], async (err, result) => {
        if (err) {
          await error_message(msg);
          return;
        }
        if (result.length == 0) {
          await send_message("Eu não encontrei esse usuário no meu banco de dados.", msg, 'error');
          return;
        }
        query = `DELETE FROM user WHERE user_id = ?;`
        con.query(query, [id], async (err, result) => {
          if (err) {
            await error_message(msg);
            return;
          }
        });
        await send_message("Usuário deletado com sucesso.", msg, 'check');
      }
      )
}