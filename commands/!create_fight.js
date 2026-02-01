const { send_message, read_file, write_file } = require("./commands/utils/utils.js");
const fight_data_path = './data/fights.json'
exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
  
	let fight_name = content.split(" ")[0];
  
	for (let fight of fights) {
	  if (fight[0] == fight_name) {
		await msgTimeout("Já existe uma luta com esse nome!", msg, 'error');
		return;
	  }
	}
  
	content = content.split(" ").slice(1).join(" ");
	let fighters = content.split(" | ");
	let fight = [];
	for (let fighter of fighters) {
	  // naka 300000 V 299231 F 10 D 10 R
	  let infos = fighter.split(" ");
	  if (infos.length == 7) {
		// nesse caso o caba botou só o dano
		infos = infos.concat(['0', 'r'])
	  } else if (infos.length == 9) {
		  // nesse caso, ele pode ter botado só a resis
		  if (infos[5] == '0') infos[6] = 'd';
  
		  // ele também pode ter botado a resis em 0 0
		  if (infos[7] == '0') infos[8] = 'r'
  
	  } else if (infos.length > 9 || [6,8].includes(infos.length)) {
		  // nesse caso tem mais coisa do que deveria ou não tem coisa o suficiente
		  await msgTimeout("Insira os dados no modelo correto!", msg, 'error');
		  return;
	  } else {
		  // tudo certo, sem dano nem resis, adiciona o padrão
		  infos = infos.concat(['0', 'd', '0', 'r'])
	  }
  
  
	  let fighter_obj = {
		name: infos[0],
		hp: infos[1],
		hp_emoji: infos[2],
		str: infos[3],
		str_emoji: infos[4],
		dmg_buff: infos[5],
		dmg_emoji: infos[6],
		res_buff: infos[7],
		res_emoji: infos[8]
	  };
	  try {
		let NaN_hp_str = [fighter_obj.hp, fighter_obj.str].some(isNaN);
		//se a vida ou força não são números
		let NaN_dmg_res = [fighter_obj.dmg_buff, fighter_obj.res_buff].some((x) => (isNaN(x) && !x.includes("%")) || (x.includes('%') && isNaN(parseInt(x))))
		// se o dano ou resis não é um número e não tem porcentagem (ex.:'skjas'), ou tem porcentagem mas não tem número (ex.:'asj%')
		if (NaN_hp_str || NaN_dmg_res) {
		  await send_message("Insira os dados no modelo correto!", msg, 'error');
		  return;
		}
	  } catch {
		await send_message("Insira os dados no modelo correto!", msg, 'error');
		return;
	  }
	  
	  fight.push(fighter_obj);
	}
	await msgTimeout(`A luta ${fight_name} foi criada!`, msg, 'check');
	await msg.delete();
  
	fights.push([fight_name, fight])
	chats.push(msg.channel)
	write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
}
