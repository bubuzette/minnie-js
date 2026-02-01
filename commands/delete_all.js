const { send_message, message_filter, is_adm } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	let messageUser = msg.author;
	if (!messageUser) return;
	let amount = parseInt(content);
	if (!amount) return await send_message("...limpei nada ,  ,)", msg, 'error');
	//if (!is_adm(msg)) return await send_message("Você não tem permissão para usar esse comando!", msg, 'error');

	msg.channel.messages
	  .fetch({ limit: 100, })
	  .then(async (messages) => {
		  messages = messages.filter((m) => message_filter(m));
		  messages = Array.from(messages.values()).slice(0, amount + 1);
		  if (messages.length === 0) return await send_message("...limpei nada ,  ,)", msg, 'error');
  
		  msg.channel.bulkDelete(messages, true);
		  await send_message(`Eu limpei \`${messages.length-1}\` mensagens de todo mundo!`, msg, 'cleaning', false)
				.then((sentMessage) => {
				  setTimeout(() => { sentMessage.delete(10000).catch(() => {}) }, 3000);
				});
	  });
}