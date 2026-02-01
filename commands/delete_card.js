const { con } = require("../database.js");
const { is_adm, send_message, error_message } = require("./utils/utils.js");

exports.run = async (msg, content) =>{
    let id;
    if (!is_adm(msg)) {
      await msg.reply("[ :x: ] ");
      await send_message("Você não tem permissão para usar esse comando!", msg, 'error');
      return;
    }
    id = content;
    ["@", "<", ">"].forEach((x) => (id = id.replace(x, "")));
    con.query(`SELECT * FROM card WHERE card_id = ?;`, [id], async (err, result) => {
      if (err) {
        await error_message(msg);
        return;
      }
      if (result.length == 0) {
        await send_message("Eu não encontrei esse usuário no meu banco de dados.", msg, 'error');
        return;
      }

      con.query(`DELETE FROM card WHERE card_id = ?;`, [id], async (err, result) => {
        if (err) {
          await error_message(msg);
          return;
        }
      });
      await send_message("Usuário deletado com sucesso.", msg, 'check');
    })
}
