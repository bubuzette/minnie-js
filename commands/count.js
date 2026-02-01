const { send_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	await send_message(`A mensagem contém **\`\[${content.length}\]\`** ${content.length === 1 ? "caractere" : "caracteres"}!`, msg, 'think');
}