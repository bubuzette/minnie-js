const { send_message, read_file } = require("./commands/utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let fight_chats = Object.values(fights_json[1])[0];
  
	if (fights.length === 0) return "[ :x: ] Não existe nenhuma luta ainda!";
	let message_fights = "";
	let last_chat;
	for (let fight of fights) {
	  if (last_chat != fight_chats[fights.indexOf(fight)]) {
		last_chat = fight_chats[fights.indexOf(fight)];
		message_fights += `\`${last_chat.name}\`\n`
	  }
	  message_fights += "> `" + fight[0] + "`\n";
	}
	await send_message(message_fights, msg);
}