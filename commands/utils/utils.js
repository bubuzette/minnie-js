const Discord = require("discord.js");
const prefixList = ["m!", "!"];
const fs = require('fs');
const { evaluate } = require("mathjs");
const commandList = [
	"d","rolls","clear","choose","say",
	"pintometro","calc","apagarOffs",
	"apagarAll","criarLuta","mostrarLutas",
	"mostrarLuta","addVida","removerVida",
	"addForca","removerForca","formatarLuta",
	"apagarLuta","addUser","deleteUser",
	"card", "deleteCard", "status"
];

async function error_message(msg) {
	await send_message("Aconteceu um erro...", msg, 'error');
}

function has_prefix(str) {
	console.log(str);
	console.log(str.startsWith("!"));
	for (let i = 0; i < prefixList.length; i++) if (str.startsWith(prefixList[i])) return true;
	return false;
}

function random_int(min, max) {
	return Math.floor(Math.random() * (max + 1 - min) + min);
}

function is_adm(msg) {
	return msg.member
		.permissionsIn(msg.channel)
		.has(Discord.PermissionsBitField.Flags.Administrator);
	}

async function guess_command(msg, cmd) {
	let guess = match_command(cmd);
	if (guess)
		await send_message(`O que é **${cmd}**? Você quis dizer **${guess}**?`, msg, 'think');
	else
		await send_message(`Não entendi...`, msg, 'think');
}

function match_command(guess) {
	if (guess === "roll") return "d";
	let best_match = { command: "", points: 0 };
	let points = 0;
	for (command of commandList) {
		if (command.startsWith(guess)) return command;

		for (letter of command)
			if (guess.includes(letter)) points += 1;

		if (points > best_match.points) best_match = { command, points };

		points = 0;
	}
	return best_match.command;
}

async function send_message(messageContent, msg, messageType='none', reply=true, timeout=false) {
	let emojis = {
		'error' : '[ ❌ ]',
		'check' : '[ ✅ ]',
		'think' : '[ 🧠 ]',
		'roll'  : '[ 🎲 ]',
		'cleaning' : '[ 🧹 ]',
		'none'  : ''
	};
	if (messageContent.length+6 > 2000) return msg.reply(`${emojis['error']} A mensagem excedeu 2 mil caracteres!`);
	if (!reply) {
		if (timeout) return msg.channel.send(`${emojis[messageType]} ${messageContent}`).then((sentMessage) => {
			setTimeout(() => {sentMessage.delete(10000)}, 3000)});
		if (!timeout) return msg.channel.send(`${emojis[messageType]} ${messageContent}`);
	} else {
		if (timeout) return msg.reply(`${emojis[messageType]} ${messageContent}`).then((sentMessage) => {
			setTimeout(() => {sentMessage.delete(10000)}, 3000)});
		if (!timeout) return msg.reply(`${emojis[messageType]} ${messageContent}`)
	}	
}

function read_file(filePath) {
	try {
	  const data = fs.readFileSync(filePath);
	  return data.toString();
	} catch (error) {
	  console.error(`Erro tentando ler o arquivo: ${error.message}`);
	}
}

async function write_file(file_path, data) {
	try {
		fs.writeFileSync(file_path, data);
	} catch (error) {
		console.error(`Erro tentando sobrescrever o arquivo: ${error.message}`);
	}
}

function apply_aliases(cmd) {
	let found = false;
	const commands = JSON.parse(read_file('./data/command_aliases.json'));
	for (let command of commands) {
	  if (Object.keys(command).includes(cmd) || Object.values(command)[0].includes(cmd)) {
		found = true;
		cmd = Object.keys(command)[0];
		break;
	  }
	}
	return cmd
}

function process_command(...args) {
	let input = args[0];
	let author_id = args[1];
	let reply = false;
	const regex_random = /\{\{RANDOM\((.*?)\)\}\}/;
  
	let result = input;
	while (regex_random.test(result)) {
	  result = result.replace(regex_random, (match, group) => {
		const options = group.split(',').map(item => item.trim().replace(/^"|"$/g, ''));
		return options[random_int(0, options.length - 1)];
	  });
	}
	
	const regex_mention = /\{\{USERMENTION\}\}/;
	while (regex_mention.test(result)) {
	  result = result.replace(regex_mention, `<@${author_id}>`);
	}

	const regex_reply = /\{\{REPLY\}\}/;
	while (regex_reply.test(result)) {
		reply = true;
		result = result.replace(regex_reply, "");
	}
  
	return [result, reply];
}

async function msgTimeout(str, msg, messageType) {
	await send_message(str, msg, messageType)
}

function change_stats(fighter, stat_type, value, emoji) {
	switch (stat_type) {
	  case 'hp':
		if (fighter.res_buff != 0 && value < 0) {
			let damage;
			if (isNaN(fighter.res_buff)) {
				damage = evaluate(`${value}-${fighter.res_buff}`)
			} else {
				damage = evaluate(`${value}+${fighter.res_buff}`)
			}
			value = damage > 0 ? 0 : damage
		}
		fighter.hp = parseInt(fighter.hp) + value;
		break;
	  case 'str':
		fighter.str = parseInt(fighter.str) + value;
		break;
	  case 'dmg':
		fighter.dmg_buff = value;
		fighter.dmg_emoji = emoji;
		break;
	  case 'res':
		fighter.res_buff = value;
		fighter.res_emoji = emoji;
	}
	return fighter;
}

async function check_error(error_id, params, interaction) {
	let fight_id, fighter_id, fights;
	switch (error_id){
	  case 1:
		fight_id = params[0]
		if (fight_id === -1 || fight_id == undefined) {
		  await interaction.reply("[ :x: ] Essa luta não existe...");
		  return true;
		}
		break;
	  case 2:
		if (params[0].some(isNaN) || isNaN(params[1])) {
		  await interaction.reply("Insira um número válido!", params[2], 'error');
		  return true;
		}
		break;
	  case 3:
		// if (await checarErro(3, [idLutador, lutaId, msg, lutas])) return;
		fighter_id = params[0];
		fight_id = params[1];
		fights = params[2];
		if (fighter_id + 1 > fights[fight_id][1].length || fighter_id + 1 <= 0) {
		  await interaction.reply("Insira um número entre 1 e o número de lutadores na luta.", msg, 'error');
		  return true;
		}
		break;
	  case 4:
		fighter_id = params[0];
		if (fighter_id == -1 || fighter_id == undefined) {
		  await interaction.reply("Escreva o nome/número correto de um lutador!", msg, 'error');
		  return true;
		}
		break;
	}
	return false
}

function find_fight(fight_name, fights, chats, interaction) {
	let fight_id;
	for (let fight of fights) {
	  if (fight[0] == fight_name) {
		if (!(chats[fights.indexOf(fight)].guildId == interaction.channel.guildId)) continue;
		fight_id = fights.indexOf(fight);
		break;
	  }
	}
	return fight_id
}
function is_roll_format(message) {
	const regex = /^(\d*)d(\d+)$/i;
	return regex.test(message); // mais direto
}

function message_filter(m, filter_by = false) {
	const substrs = [
		"m!d", "m!rolls", "m!choose",
		"[ :game_die: ]", "[ 🎲 ]",
		"[ :brain: ]", "[ 🧠 ]",
		"`", "> ", "!"
	];
	const has_prefix = substrs.some(substr => m.content.startsWith(substr));
	const allow_message = has_prefix || is_roll_format(m.content);
	if (m.author.bot) return false;
	if (m.webhookId !== null) return false;
	if (filter_by !== false && m.author.id !== filter_by) return false;
	return !allow_message;
}

async function get_cmd_target(msg, content) {
	let user_id = content.split(" ")[0];
  
	if (user_id != "" && user_id.includes("@")) {
	  ["@", "<", ">"].forEach((x) => (user_id = user_id.replace(x, "")));
	  if (user_id === "") {
		await send_message("Mencione alguém no modelo correto!", msg, 'error');
		return;
	  }
	  return user_id;
	}
  
	return msg.author.id;
}

async function show_fight(msg, content) {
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
	await send_message(message, msg);
	await msg.delete();
}

module.exports = {
	has_prefix           : has_prefix,
	random_int           : random_int,
	is_adm               : is_adm,
	match_command        : match_command,
	guess_command        : guess_command,
	send_message         : send_message,
	read_file            : read_file,
	write_file           : write_file,
	error_message        : error_message,
	apply_aliases        : apply_aliases,
	process_command 	 : process_command,
	msgTimeout 			 : msgTimeout,
	change_stats 		 : change_stats,
	check_error 		 : check_error,
	find_fight			 : find_fight,
	message_filter 		 : message_filter,
	get_cmd_target 		 : get_cmd_target,
	show_fight			 : show_fight
}