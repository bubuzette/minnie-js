const { send_message } = require('./utils/utils.js');
const fs = require('fs');
const path = require('path');

exports.run = async (msg, content) => {
	if (!msg.member) return;
	const members = await msg.guild.members.fetch();
	const owner = await msg.guild.fetchOwner();
	const botMember = await msg.guild.members.fetchMe();
	const role = msg.mentions.roles.first();


	if (!role) {
		return await send_message('Você precisa mencionar um cargo', msg, 'error', true);
	}

	if (msg.author.id !== owner.id) {
		return await send_message('Apenas o dono do servidor pode usar este comando.', msg, 'error', true);
	}

	if (botMember.roles.highest.position <= role.position) {
		return await send_message('Meu cargo precisa estar acima das VÍTIMAS que têm esse cargo.', msg, 'error', true);
	}

	const kickable = members.filter(member => 
		member.roles.cache.has(role.id) && 
		botMember.roles.highest.position > member.roles.highest.position
	);

	if (kickable.size === 0) {
		return await send_message('Não encontrei membros kickáveis com esse cargo.', msg, 'error', true);
	}

	await send_message(`Expulsando ${kickable.size} membros com o cargo \`${role.name}\`...`, msg, 'cleaning', false);

	/* configurando o log */
	const serverName = msg.guild.name.replace(/[^a-zA-Z0-9]/g, '_'); // nome do server sem caracteres especiais
	const date = new Date().toISOString().replace(/[:.]/g, '-').split('T'); // data no formato certo
	const fileName = `${serverName}-${date[0]}-${date[1].slice(0,5)}.txt`; // nome do arquivo
	const logPath = path.join(__dirname, 'kick_logs', fileName); // caminho do log

	// header do log
	let logData = `METENDO BALA (log de kicks) - ${new Date().toLocaleString()}\n`;
	logData += `Cargo das vítimas: ${role.name} (${role.id})\n`;
	logData += `Vítimas totais: ${kickable.size}\n\n`;

	let count = 0;
	for (const member of kickable.values()) {
		// aplica timeout
		await new Promise(resolve => setTimeout(resolve, 1000));
		try {
			await member.kick(`Assassinado: cargo ${role.name}`);
			logData += `User: ${member.user.tag} | ID: ${member.id}\n`;
		} catch (error) {
			console.error(error);
		}
		count++;
	}

	// se a pasta n existe, cria ela
	if (!fs.existsSync(path.join(__dirname, 'kick_logs'))) {
		fs.mkdirSync(path.join(__dirname, 'kick_logs'));
	}
	// cria o arquivo do log
	fs.writeFileSync(logPath, logData);
	// envia msg + arquivo
	await msg.channel.send({ content: '[ :smiling_imp: ] EXPURGO COMPLETO AHAHAHAH. Aqui está um pequeno relatório:', files: [logPath] });
}