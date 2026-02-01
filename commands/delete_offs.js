const { send_message, message_filter } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	let user = msg.author;
	if (!user) return;
	let amount = parseInt(content);
	if (!amount) return await send_message("...limpei nada ,  ,)",msg, 'error');

	msg.channel.messages
	.fetch({ limit: 100, })
	.then(async (messages) => {
	let filter_by = user.id;
	messages = messages.filter((m) => message_filter(m, filter_by));
	messages = Array.from(messages.values()).slice(0, amount + 1);
	if (messages.length === 0) return await send_message("...limpei nada ,  ,)",msg, 'error');

	msg.channel.bulkDelete(messages, true);
	await send_message(`Eu limpei \`${messages.length-1}\` mensagens de **${user.username}**!`, msg, 'cleaning', false)
			.then((sent_message) => {
			setTimeout(() => { sent_message.delete(10000) }, 3000);
			});
	});
}