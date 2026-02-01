const { EmbedBuilder, ApplicationCommandType } = require("discord.js");
const { read_file, apply_aliases } = require("./utils/utils.js");

const folder_path = './help'

exports.run = async (msg, content) => {
    let cmd = content.toLowerCase();
    let _apply_aliases = apply_aliases(cmd.toLowerCase());
    const image = cmd == '' ? 'https://i.imgur.com/0CreyOw.jpeg' : null;
    cmd = cmd == ''
          ? 'help' : _apply_aliases != cmd
          ? 'default' : _apply_aliases;
    const description = read_file(`${folder_path}/${cmd}.txt`);
    const title = '\`୭·࣭࣪̇『💞』O Fodástico Guia de Como Usar a Minnie ˚˳⊹\`';
    const embed = new EmbedBuilder()
            .setColor('#f66b99')
            .setTitle(title)
            .setDescription(description)
            .setImage(image)
            .setTimestamp();
    msg.channel.send({ embeds: [embed] })
}
