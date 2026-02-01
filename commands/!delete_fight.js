const { read_file, write_file } = require("./commands/utils/utils.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];
  
	await msg.delete();
	for (let i = 0; i < fights.length; i++) {
	  if (fights[i][0] === content) {
		fights.splice(i, 1);
		write_file(fight_data_path, JSON.stringify([{"fights" : fights}, {"chats" : chats}]));
		await msgTimeout("A luta foi apagada com sucesso.", msg, 'check');
		return;
	  }
	}
	await msgTimeout("Essa luta não existe...", msg, 'error');
}