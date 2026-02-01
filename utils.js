const { read_file, send_message } = require("./commands/utils/utils.js");
const fs = require('fs');

async function check_mention(msg) {
	if (msg.content === "<@1147574978791870588>") await send_message("[ :wave: ] Oie, alguém chamou?", msg);
}

//const rpc = require('discord-rich-presence')('1147574978791870588');
/*async function set_activity() {
  rpc.updatePresence({
    state: '୭·࣭࣪̇『💞』Passo 72 - Achar uma mulher pra Sofia',
    details: '୭·࣭࣪̇『🔶』Em processo de dominação mundial',
    largeImageKey: 'embedded_background', 
    largeImageText: 'Hehehe', 
    smallImageKey: 'bar_zzz', 
    smallImageText: 'Zzz...',
    buttons: [
        { label: '୭·࣭࣪̇『🤖』Como conservar a Moon', url: 'https://youtu.be/Wu3Y_v8JeE8?si=zblCi-ZHgktZeQUO' },
        { label: '୭·࣭࣪̇『😈』H4CK3D by Prufer unity', url: 'https://youtu.be/JASht-CIvss?si=qynJosHnbVASJTFa' }
    ]
  })
}*/

function apply_aliases(cmd) {
	const commands = JSON.parse(read_file('./data/command_aliases.json'));
	for (let command of commands) {
	  if (Object.keys(command).includes(cmd) || Object.values(command)[0].includes(cmd)) {
		cmd = Object.keys(command)[0];
		break;
	  }
	}
	return cmd
}

function get_command_names() {
	let files = fs.readdirSync('./commands');
	let commands = [];
	for (let file_name of files) {
		if (file_name.startsWith('!')) continue;
		if (!file_name.endsWith('.js')) continue;
		commands.push(file_name.slice(0, -3));
	}
	return commands;
}

module.exports = {
	check_mention : check_mention,
	apply_aliases : apply_aliases,
	get_command_names : get_command_names
}