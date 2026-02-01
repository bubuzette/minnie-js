const { read_file, write_file } = require("../commands/utils/utils.js")

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	let options = interaction.options;
	
	let fight_name = options.getString('fight-name');
    const fighter = {
      name: options.getString('name'),
      hp: options.getInteger('hp'),
      hp_emoji: options.getString('hpemoji') || '❤️',
      str: options.getInteger('str'),
      str_emoji: options.getString('stremoji') || '💢',
      dmg_buff: options.getString('dmg') || '0',
      dmg_emoji: options.getString('dmgemoji') || '❌',
      res_buff: options.getString('res') || '0',
      res_emoji: options.getString('resemoji') || '❌'
    };
	for (let fight of fights) {
		if (fight[0] == fight_name) {
			if (!(chats[fights.indexOf(fight)].guildId == interaction.channel.guildId)) continue;
			fight[1].push(fighter)
		}
	}

	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
	await interaction.reply(`[ :white_check_mark: ] Lutador ${fighter.name} adicionado!`);
}