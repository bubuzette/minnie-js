const { random_int, send_message } = require('./utils/utils.js');

exports.run = async (msg, content) => {
    let word;
    let sum = 0;
    let operator;
    let elements;
    
    const count_sum = (content.match(/\+/g) || []).length;
    const count_sub = (content.match(/\-/g) || []).length;
    if (count_sum > 1 || count_sub > 1 || (count_sum === 1 && count_sub === 1)) {
        return await send_message("Digite uma expressão válida!", msg.channel, 'error');
    }

    operator = count_sum ? "+" : count_sub ? "-" : undefined;

    if (isNaN(content.replace(/\s/g, ""))) {
        if (operator) {
            let parts = content.split(operator);
            if (parts.length !== 2 || parts.some(e => isNaN(e.trim()))) {
                return send_message("Digite uma expressão válida!", msg, 'error');
            }
            
            elements = parts.map(e => e.trim());
            sum = parseInt(elements[1]) * (operator === "-" ? -1 : 1);
            content = elements[0];
        } else {
            let parts = content.split(" ");
            content = parts.shift();
            word = parts.join(" ");
        }
    }


    const n = parseInt(content);
    if (isNaN(n) || n <= 0)
        return await send_message("Digite um número válido!", msg, 'error');
    
    const rolls = Array.from({ length: 3 }, () => random_int(1, n));
    const roll = rolls[random_int(0, rolls.length - 1)];
    const result = Math.max(0, Math.min(n, roll + sum));
    
    let dodge = "";
    if (n >= 10 && n <= 13)
        dodge = roll < 6 ? "Você foi atingido!" : "Você desviou!";

    const message = word 
        ? `O resultado de **\`${word}\`** é \`[${roll}]\`${sum ? ` ➵ \`[${result}]\`` : ""}. ${dodge}`
        : `O resultado é \`[${roll}]\`${sum ? ` ➵ \`[${result}]\`` : ""}. ${dodge}`;
    
    await send_message(message, msg, 'roll');
    
    if (roll == 1 && msg.author.id == "770119740877570079") {
        msg.channel.send("KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK")
    }
}