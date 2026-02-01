const { evaluate } = require("mathjs");
const { read_file, write_file, show_fight } = require("./utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (msg, content, stat_type, multiplier = 1, dmg_emoji = '💥', res_emoji = '🛡️') => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
	
	let fight_id = find_fight(content, fights);
	let value;
	
	if (await check_error(1, [fight_id, msg])) return;
  
	content = content.split(" ");
	let fighters = content[1].split(",");
  
	if (!['DANO', 'RESIS'].includes(stat_type)) {
	  try {
		value = evaluate(content.slice(2))[0];
	  } catch {
		await msgTimeout("Insira um número ou expressão válida!", msg, 'error');
		return;
	  }
	  value *= multiplier;
	} else {
	  value = content.slice(2)[0];
	  if ((isNaN(value) && !value.includes("%")) || (value.includes('%') && isNaN(parseInt(value)))) {
		await msgTimeout("Insira um valor válido para o buff!", msg, 'error');
		return;
	  }
	}
	let fighter_id, fighter_obj;
  
	for (let i of fighters) {
	  if (isNaN(i)) {
		for (let fighter of fights[fight_id][1]) {
		  if (fighter.name.toLowerCase().includes(i.toLowerCase())) {
			fighter_id = fights[fight_id][1].indexOf(fighter);
		 }
		}
	  } else {
		fighter_id = parseInt(i) - 1;
	  }
  
	  if (await check_error(4, [fighter_id, msg])) return;
	  if (await check_error(3, [fighter_id, fight_id, msg, fights])) return;
  
	  fighter_obj = fights[fight_id][1][fighter_id];
	  
	  fights[fight_id][1][fighter_id] = change_stats(fighter_obj, stat_type, value, dmg_emoji, res_emoji);
	}
	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
	await show_fight(msg, content.split(" ")[0], fights);
  }