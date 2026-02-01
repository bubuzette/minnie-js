const { read_file } = require("../commands/utils/utils.js");
const { EmbedBuilder } = require("discord.js");

const fight_data_path = './data/fights.json'

exports.run = async (interaction) => {
	let fights_json = JSON.parse(read_file(fight_data_path))
	let fights = Object.values(fights_json[0])[0];
	let chats = Object.values(fights_json[1])[0];

	let options = interaction.options;
	let fight_name = options.getString('fight-name');
  
	let show_fight;
	for (let fight of fights) {
		if (fight[0] == fight_name) {
			if (!(chats[fights.indexOf(fight)].guildId == interaction.channel.guildId)) continue;
			show_fight = fight[1];
			if (show_fight.length == 0) {
				await interaction.reply("> *Ainda não existem lutadores nessa luta. Use \`/lutador-add\` para adicionar.*")
				return;
			}
			break;
		}
	}
	if (!show_fight) {
	  await interaction.reply("[ :x: ] Essa luta não existe...");
	  return;
	}
	let message = "";
	let strength, hp, dmg_display, res_display;
	for (let fighter of show_fight) {
	  strength = parseInt(fighter.str);
	  hp = parseInt(fighter.hp);
	  
	  if (!isNaN(fighter.dmg_buff)) {
		if (!fighter.dmg_buff.toString().includes('%')) {
			dmg_display = parseInt(fighter.dmg_buff).toLocaleString("pt-BR");
		  }
	  }
	  else {
		dmg_display = fighter.dmg_buff
	  }

	  if (!isNaN(fighter.res_buff)) {
		if (!fighter.res_buff.toString().includes('%')) {
			dmg_display = parseInt(fighter.res_buff).toLocaleString("pt-BR");
		  }
	  }
	  else {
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
	let title = `𒊹  ❦• |   ${fight_name.charAt(0).toUpperCase() + fight_name.slice(1)}   | •❦  𒊹`
	const embed = new EmbedBuilder()
            .setColor('#f66b99')
            .setDescription(message)
			//.setTitle(title)
			.setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true }) })
			//.setTimestamp()

	await interaction.reply({ embeds: [embed] });
}