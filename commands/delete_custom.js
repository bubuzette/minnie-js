const { con } = require("../database.js");
const { is_adm, send_message, error_message } = require("./utils/utils.js");
exports.run = async (msg, command_name) => {
	let query = `SELECT * FROM custom_commands WHERE command_name = ? AND id_server = ? AND id_criador = ?`
	con.query(query, [command_name, msg.guild.id, msg.author.id], async (err, result) => {
	  if (!is_adm(msg) && result[0].id_creator != msg.author.id) {
		await send_message("Você precisa ter permissões de administrador ou ser o criador do comando para removê-lo!", msg, 'error');
		return;
	  }
	  query = `DELETE FROM custom_commands WHERE command_name = ? AND id_server = ?`;
	  con.query(query, [command_name, msg.guild.id], async (err, result) => {
		  if (err) {
			  console.log(err);
			  await error_message(msg);
			  return;
		  }
		  if (result.affectedRows == 0) {
			  await send_message("Esse comando não existe.", msg, 'error');
			  return;
		  }
		  await send_message(`O comando \`${command_name}\` foi deletado!`, msg, 'check');
	  })
	})
}