const { send_message } = require("./utils/utils.js")

exports.run = async (msg, content) => {
	await send_message("Usuário banido com sucesso.", msg, 'check');
}