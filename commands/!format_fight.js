const { send_message } = require("./commands/utils/utils.js")
exports.run = async (interaction) => {
	for (i of [".", ": ", "> ", "`"]) {
	  content = content.replaceAll(i, "");
	}
	content = content.replaceAll("\n", " | ");
	await send_message(content, msg);
}