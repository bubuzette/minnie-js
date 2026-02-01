const { send_message, read_file } = require("../commands/utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let fight_chats = Object.values(fights_json[1])[0];
  
	if (fights.length === 0) {
		await interaction.reply("[ :x: ] Não existe nenhuma luta ainda!");
		return;
	}
	let message_fights = "";
	let last_chat;
	for (let fight of fights) {
		if (!(fight_chats[fights.indexOf(fight)].guildId == interaction.channel.guildId)) continue;
		if (last_chat != fight_chats[fights.indexOf(fight)]) {
			last_chat = fight_chats[fights.indexOf(fight)];
			message_fights += `\`${last_chat.name}\`\n`
		}
	  message_fights += "> `" + fight[0] + "`\n";
	}
	if (message_fights == '') {
		await interaction.reply("[ :x: ] Não existe nenhuma luta ainda!");
		return;
	}
	await interaction.reply(message_fights);
}