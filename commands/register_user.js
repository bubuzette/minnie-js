const { con } = require("../database.js");
const { send_message, read_file, write_file, error_message } = require("./utils/utils.js");
const client = require("../client.js");
let values_insert;
const register_data_path = './data/register_user.json'

exports.run = async (msg) => {
	let register_json = JSON.parse(read_file(register_data_path));
	let register_array = Object.values(register_json[0])[0];
  
	let channel_id = register_array[2];
	let message_id = register_array[0];
  
	let channel = await client.channels.fetch(channel_id)
	let bot_message = await channel.messages.fetch(message_id);
  
	if (msg.content.toLowerCase() == "cancelar") {
	  await bot_message.edit("[ :brain: ] Comando cancelado.");
	  write_file(register_data_path, JSON.stringify([{"register" : []}]))
	  return;
	}
  
	let user_data = msg.content.split(" ");
	switch (register_array[3]) {
		case 1:
		  register_array[4].push(msg.content);
		  await bot_message.edit("[ :moyai: ] Agora insira a VIDA e PODER, nessa ordem, separados por espaços!\n\n```xml\n< Exemplo: 10000 4500 >\n```");
		  register_array[3] = 2;
		  break;
		case 2:
		  if (user_data.length != 2) {
			await send_message("Insira os dois valores da forma descrita!", msg, 'error');
			break;
		  }
		  if (user_data.some(isNaN)) {
			await send_message("Insira apenas números!", msg, 'error');
			break;
		  }
		  user_data.forEach((x) => {
			register_array[4].push(x);
		  });
		  await bot_message.edit("[ :brain: ] Agora insira ESTILO DE LUTA!");
		  register_array[3] = 3;
		  break;
		case 3:
		  register_array[4].push(user_data.join(" "));
		  await bot_message.edit("[ :brain: ] Agora insira o número de HABS e SLOTS DE HABS, nessa ordem, separados por espaços!\n\n```xml\n< Exemplo: \"4 0\" >\n```");
		  register_array[3] = 4;
		  break;
		case 4:
		  if (user_data.length != 2) {
			await send_message("Insira os dois valores da forma descrita!", msg, 'error');
			break;
		  }
		  if (user_data.some(isNaN)) {
			await send_message("Insira apenas números!", msg, 'error');
			break;
		  }
		  user_data.forEach((x) => {
			register_array[4].push(x);
		  });
  
		  values_insert = [register_array[1]];
		  // 100 100 100 char char char 10 10 10
		  for (let i of register_array[4]) {
			if (isNaN(i))
				values_insert.push(i);
			else
				values_insert.push(parseInt(i))
		  }
		  values_insert.push(msg.guild.id);
		  console.log(values_insert);
		  
		  let query = `INSERT INTO user(user_id, user_name, user_hp, user_str, user_fight_style, user_habs, user_slots, guild_id, user_reputation, user_technique, user_combat) VALUES (?,?,?,?,?,?,?,?,0,0,0);`
		  con.query(query, values_insert, async (err, result) => {
			  if (err) {
				console.log(err);
				await error_message(msg);
				return [];
			  }
			});
		  await bot_message.edit("[ :white_check_mark: ] Prontinho! O usuário foi registrado.");
		  register_array = [];
		  break;
	  }
	  write_file(register_data_path, JSON.stringify([{"register" : register_array}]))
}