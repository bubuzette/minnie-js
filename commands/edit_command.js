const { con } = require("../database.js");
const { send_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	// m!editar <nome> <conteudo>
	const args = content.split(" ");
	if (args.length < 2) return await send_message("Insira os dados no modelo correto!", msg, 'error');
	let cmd_name = args[0];
	let cmd_content = args.splice(1).join(" ");

	let search_module = require("./search_custom.js");
	let search_result = await search_module.run(msg, cmd_name);
	if (!search_result) return await send_message("Esse comando não existe!", msg, 'error');

	let select_command = `UPDATE custom_commands SET content = ? WHERE command_name = ? AND id_server = ?`;
	con.query(select_command, [cmd_content, cmd_name, msg.guild.id], async (err, result) => {
		if (err) {
			console.log(err);
			await error_message(msg);
			return;
		}
		await send_message(`O comando \`${cmd_name}\` foi editado com sucesso!`, msg, 'check');
	});
}