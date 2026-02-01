const { random_int, send_message } = require('./utils/utils.js');

exports.run = async (msg, content)  =>  {
	let message, size, nickname, pp;
	message = "```xml\n< Analisando penis . . . ☝️🤓💦 >\n```\n";
	if (random_int(0, 20) === 10) {
	  pp = `8${"=".repeat(30)}D`;
	  message += `\`\`\`xml\n < OH MY GOD UM PINTO SHINY!!!! QUE LIINDOOOO 😭💦🥛 >\n\`\`\`\n`;
	  message += `\`\`\`xml\n < OLHE A BENGA MONSTRA DE ${content.toUpperCase()} >\n\`\`\`\n`;
	  message += `\`\`\`xml\n < ${pp} >\n\`\`\`\n`;
	  await send_message(message, msg);
	  return;
	}
	size = random_int(0, 15);
	if (size <= 5) {
	  nickname = "gravetinho";
	  message += "```xml\n < QUE RIDÍÍÍCULOOOOO 😭😭😭 >\n```\n";
	} else if (size > 5 && size < 10) {
	  nickname = "meia bomba";
	  message += "```xml\n< 'E-Está na média' FUDIIIIDOOOO 😂😂😂 >\n```\n";
	} else if (size >= 10) {
	  nickname = "porrete";
	  message += "```xml\n< AI QUE DILIÇA 😏 🍆💦🥛 >\n```\n";
	}
	pp = `8${"=".repeat(size)}D`;
	message += `\`\`\`xml\n < Eis o ${nickname} de ${content} >\n\`\`\`\n`;
	message += `\`\`\`xml\n < ${pp} >\n\`\`\`\n`;
  
	await send_message(message, msg);
}