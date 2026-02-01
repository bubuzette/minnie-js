const { apply_aliases, get_command_names } = require("./utils.js")
const { guess_command } = require('./commands/utils/utils.js');

async function change_fight(msg, content, cmd) {
	let status_map = {
		"_hp" : "VIDA", "str" : "FORCA",
		"dmg" : "DANO", "res" : "RESIS"
	}
	let multiplier = cmd.startsWith("add") ? 1 : -1;

	let module = require("./commands/change_fight.js");
	module.run(msg, content, status_map[cmd.slice(-3)], parseInt(multiplier));
}

async function execute_command(msg, command) {
	let cmd = command.split(" ")[0];
	let content = command.replace(cmd, "").trim();
	cmd = apply_aliases(cmd.toLowerCase());
	if (["add_hp", "add_str", "set_dmg", "set_res", "remove_hp", "remove_str"].includes(cmd))
		return change_fight(msg, content, cmd);

	let commands = get_command_names();
	if (!commands.includes(cmd)) return await guess_command(msg, cmd);
	try {
		let module = require(`./commands/${cmd}.js`);
		module.run(msg, content);
	} catch (error){
		console.log(error);
	}
}

module.exports = {
	execute_command : execute_command
}