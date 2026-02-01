const { send_message } = require("./utils/utils.js")

exports.run = async (msg, content) => {
	if (content == '' || content == undefined) return;

	if (!["870773704529936444", "864704828072919061"].includes(msg.author.id)) {
		await msg.delete();
		await send_message(content, msg, 'none', false);
		return;
	}
	await send_message("ayasu eu não vou namorar com você", msg);
}