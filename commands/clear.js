const { is_adm, send_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	if (isNaN(content)) {
	return await send_message("Digite quantas mensagens gostaria que eu apagasse", msg, 'error');
	}

	if (Number(content) < 0) {
	return await send_message("Digite um número positivo", msg, 'error');
	}

	const amount = Number(content) > 100 ? 101 : Number(content) + 1;

	msg.channel.bulkDelete(amount, true).then((_msg) => {
	msg.channel
		.send(`[ :broom: ] Eu limpei \`${_msg.size - 1}\` mensagens!`)
		.then((sentMessage) => {
		setTimeout(() => {
			sentMessage.delete(10000);
		}, 3000);
		});
	});
}
