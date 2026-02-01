const { con } = require("../database.js");
const { send_message } = require("./utils/utils.js");
const { EmbedBuilder } = require("discord.js");

exports.run = async (msg, content) => {
	// m!ver <nome>
	let cmd_name = content.split(" ")[0];

	let search_module = require("./search_custom.js");
	let search_result = await search_module.run(msg, cmd_name);
	if (!search_result) return await send_message("Esse comando não existe!", msg, 'error');

	let select_command = `SELECT * FROM custom_commands WHERE command_name = ? AND id_server = ?`;
	con.query(select_command, [cmd_name, msg.guild.id], async (err, result) => {
		if (err) {
			console.log(err);
			await error_message(msg);
			return;
		}
		let message = `> *\`Conteúdo:\`*\n\n\`\`\`\n${result[0].content}\n\`\`\`\n> *\`Criador:\` <@${result[0].id_creator}>*`;
		if (message.length > 2000) return await send_message("A mensagem não pode exceder 2000 caracteres...", msg, 'error');
		const embed = new EmbedBuilder()
					.setColor('#f66b99')
					.setTitle(cmd_name)
					.setDescription(message)
					.setTimestamp();
		await msg.reply({ embeds: [embed] });
	});
}