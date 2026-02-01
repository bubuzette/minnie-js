exports.run = async (interaction) => {
    const bubu = await interaction.guild.members.fetch('434726188263538698');
    const voiceState = bubu.voice;
    if (!voiceState || !voiceState.channel)
        return interaction.reply({content: `Meu pai fudido n tá em call`})
    try {
        await voiceState.setMute(false);
        await voiceState.setDeaf(false);
    }
    catch (err){
        await interaction.reply({content: 'deunao'})

    }
}
