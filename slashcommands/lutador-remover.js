const { read_file, write_file } = require("../commands/utils/utils.js")

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	let options = interaction.options;
	
	let fight_name = options.getString('fight-name');
	let fighter_name = options.getString('name');
	let lutadores, luta_indice, luta_nome;
	for (let i = 0; i < fights.length; i++) {
		if (fights[i][0] == fight_name) {
			if (!(chats[i].guildId == interaction.channel.guildId)) continue;
			lutadores = fights[i][1];
			luta_indice = i;
			luta_nome = fights[i][0];
			break;
		}
	}

	if (!lutadores) {
		await interaction.reply("[ :x: ] Eu não encontrei essa luta...");
		return;
	}
	
	let fighter;
	for (let j = 0; j < lutadores.length; j++) {
		fighter = lutadores[j];
		if (fighter.name.toLowerCase() == fighter_name) {
			lutadores.splice(j, 1);
			break;
		}
	}
	fights.splice(luta_indice, 1, [luta_nome, lutadores]);
	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
	await interaction.reply(`[ :white_check_mark: ] Lutador ${fighter.name} removido!`);
}