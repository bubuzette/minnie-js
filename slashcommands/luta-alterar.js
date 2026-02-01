const { evaluate } = require("mathjs");
const { read_file, write_file, find_fight, check_error, change_stats } = require("../commands/utils/utils.js");

const fight_data_path = './data/fights.json'
/*
	.setName('luta-alterar')
	.setDescription('Altera os atributos de um lutador')
	.addStringOption(opt => opt.setName('fight-name').setDescription('Nome da luta').setRequired(true))
	.addStringOption(opt => opt.setName('name').setDescription('Nome ou ID do lutador').setRequired(true))
	.addStringOption(opt => opt.setName('status').setDescription('O status a ser alterado').setRequired(true))
	.addStringOption(opt => opt.setName('value').setDescription('O valor a ser adicionado (ou alterado no dano ou resis)').setRequired(true))
	.addStringOption(opt => opt.setName('show').setDescription('Mostrar luta depois de alterar? (opcional)')
						.addChoices({ name : "Sim", value : "sim"},{name : "Não", value : "nao"})
	.setRequired(false))
 */
exports.run = async (interaction) => {
	// msg, content, stat_type, multiplier = 1, dmg_emoji = '💥', res_emoji = '🛡️'
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	let options = interaction.options;
	let fight_name = options.getString('fight-name')
	let fighter_name = options.getString('name')
	let status = options.getString('status')
	let value = options.getString('value')
	let show = options.getString('show') || 'sim';
	let emoji = options.getString('emoji');

	let fight_id = find_fight(fight_name, fights, chats, interaction);
	if ((isNaN(value) && !value.includes("%")) || (value.includes('%') && isNaN(parseInt(value)))) {
		await interaction.reply("[ :x: ] Insira um valor válido para o buff!");
		return;
	}
	if (!isNaN(value)) {
		try {
			value = evaluate(value);
		} catch {
			await interaction.reply("[ :x: ] Insira um número ou expressão válida!");
			return;
		}
	}
	
	if (await check_error(1, [fight_id], interaction)) return;

	let fighter_id, fighter_obj;
  

	if (isNaN(fighter_name)) {
		for (let fighter of fights[fight_id][1]) {
			if (fighter.name.toLowerCase().includes(fighter_name.toLowerCase())) {
				fighter_id = fights[fight_id][1].indexOf(fighter);
			}
		}
	} else {
		fighter_id = parseInt(fighter_name) - 1;
	}

	if (await check_error(4, [fighter_id], interaction)) return;
	if (await check_error(3, [fighter_id, fight_id, fights], interaction)) return;

	fighter_obj = fights[fight_id][1][fighter_id];
	if (!emoji) {
		emoji = status == 'dmg'
				? fighter_obj.dmg_emoji
				: fighter_obj.res_emoji
	}
	
	fights[fight_id][1][fighter_id] = change_stats(fighter_obj, status, value, emoji);

	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
	if (show == 'sim') {
		let show_module = require("./luta-mostrar.js");
		show_module.run(interaction);
	} else {
		let filter = {
			'hp' : "Vida",
			'str' : "Força",
			'dmg' : "Dano",
			'res' : "Resistência"
		}
		await interaction.reply(`[ :white_check_mark: ] **\`${filter[status]}\`** de **\`${fights[fight_id][1][fighter_id].name}\`** alterado(a).`)
	}
  }