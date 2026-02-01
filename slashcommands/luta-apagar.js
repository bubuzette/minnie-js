const { read_file, write_file } = require("../commands/utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	let options = interaction.options
	let fight_name = options.getString('fight-name')
	
	for (let i = 0; i < fights.length; i++) {
	  if (fights[i][0] === fight_name) {
		if (!(chats[i].guildId == interaction.channel.guildId)) continue;
		fights.splice(i, 1);
		chats.splice(i, 1);
		write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
		await interaction.reply("[ :white_check_mark: ] A luta foi apagada com sucesso.");
		return;
	  }
	}
	await interaction.reply("[ :x: ] Essa luta não existe...");
}