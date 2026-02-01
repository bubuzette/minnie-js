const { random_int, send_message } = require('./utils/utils.js');

exports.run = async (msg, content) => {
    let word = isNaN(content) ? content.split(" ").slice(1).join(" ") : undefined;
    let n = parseInt(content.split("d")[1]);
    let n_rolls = parseInt(content.split("d")[0]);

    if (isNaN(n) || isNaN(n_rolls) || n_rolls > 1000 || n_rolls <= 0)
        return await send_message("Digite números válidos!", msg, 'error');

    let rolls = Array.from({ length : n_rolls }, () => random_int(1, n)).sort((a, b) => b-a)
    let display = rolls.join(", ");
    let sum = rolls.reduce((n, a) => n + a, 0);

    const message = word
        ? `O resultado de **\`${word}\`** é \`[${display}]\`. A soma é **\`${sum}\`**!`
        : `O resultado é \`[${display}]\`. A soma é **\`${sum}\`**!`

    await send_message(message, msg, 'roll');
}
