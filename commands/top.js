// addUser, deleteUser, status, set, card, deleteCard
const { con } = require("../database.js");
const { send_message, error_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	if (content == "" || !'vida forca energia pts habs slots'.split(" ").includes(content)) {
	  await send_message("Insira um dos atributos!\n\n> *`vida, forca, energia, pts, habs, slots`*", msg, 'error');
	  return;
	}
	let attributes = {
	  'vida'      : 'hp',
	  'forca'     : 'str',
	  'energia'   : 'stamina',
	  'pts'       : 'pts',
	  'habs'      : 'habs',
	  'slots'     : 'slots',
	  'lvl_forca' : 'str_level',
	  'lvl_vel'   : 'vel_level'
	}
	let attribute = 'user_' + attributes[content];
	con.query(`SELECT user_name, ${attribute} from user where guild_id = '${msg.guild.id}'`, async (err, result) => {
	  if (err) {
		await error_message(msg);
		return;
	  }
	  let lb = result;
	  lb.sort((x, y) => y[attribute] - x[attribute]);
	  let message = "";
	  for (let i = 0; i < lb.length; i++) {
		let user = lb[i];
		let emoji = ["🥇","🥈","🥉"][i]
		emoji = emoji == undefined ? "🎖️" : emoji;
		message += `> *\`[ ${emoji} ] ${user.user_name} : ${user[attribute].toLocaleString("pt-BR")}\`*\n`
	  }
	  await send_message(message, msg);
	});
}