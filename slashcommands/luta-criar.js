const { read_file, write_file } = require("../commands/utils/utils.js");
const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	let options = interaction.options;
	let fight_name = options.getString('fight-name');

	for (let fight of fights) {
		if (fight[0] == fight_name && chats[fights.indexOf(fight)].guildId == interaction.channel.guildId) {
			await interaction.reply("[ :x: ] Já existe uma luta com esse nome!");
			return;
		}
	}

	await interaction.reply(`[ :white_check_mark: ] A luta ${fight_name} foi criada!`)

	fights.push([fight_name, []])
	chats.push(interaction.channel)
	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
}