const { send_message, read_file } = require("./commands/utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
  
	let show_fight;
	let fight_name = content;
	for (let fight of fights) {
	  if (fight[0] == fight_name) {
		show_fight = fight[1];
		break;
	  }
	}
	if (!show_fight) {
	  return "[ :x: ] Essa luta não existe...";
	}
	let message = "";
	let strength, hp, dmg_display, res_display;
	for (let fighter of show_fight) {
	  strength = parseInt(fighter.str);
	  hp = parseInt(fighter.hp);
	  
	  if (!fighter.dmg_buff.includes('%')) {
		dmg_display = parseInt(fighter.dmg_buff).toLocaleString("pt-BR");
	  } else {
		dmg_display = fighter.dmg_buff
	  }
	  if (!fighter.res_buff.includes('%')) {
		res_display = parseInt(fighter.res_buff).toLocaleString("pt-BR");
	  } else {
		res_display = fighter.res_buff
	  }
  
  
	  if (strength == 0)
		message += `> \`${fighter.name} : ${hp.toLocaleString("pt-BR")} ${fighter.hp_emoji}\`\n`;
  
	  else if (hp > 0) {
		  message += `> \`${fighter.name} : ${hp.toLocaleString("pt-BR")} ${fighter.hp_emoji} ${strength.toLocaleString("pt-BR")} ${fighter.str_emoji}\`\n`;
		  let has_dmg = fighter.dmg_buff != 0 && fighter.dmg_buff != '0';
		  let has_res = fighter.res_buff != 0 && fighter.res_buff != '0';
		  if (has_dmg) {
			message += `\`${dmg_display} ${fighter.dmg_emoji}`
		  }
		  if (has_dmg && !has_res)
			message += '\`\n'
		  else if (has_res && !has_dmg)
			message += '\`'
		  else
			message += ' '
  
		  if (has_res)
			message += `${res_display} ${fighter.res_emoji}\`\n`
	  } else {
		message += `> *~~\`${fighter.name} : 0 🥀 0 🩸\`~~*\n`;
	  }
	}
	await send_message(message, msg, 'none', false);
	await msg.delete();
}