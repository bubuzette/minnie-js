const { evaluate } = require("mathjs");
const { send_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	try {
	  await send_message(`Resultado: **\`${evaluate(content).toLocaleString("pt-BR")}\`**`, msg, 'think');
	} catch {
	  await send_message(`Insira uma expressão válida.`, msg, 'error');
	}
}