const { random_int, send_message } = require('./utils/utils.js');

exports.run = async (msg, content) => {
    let options = content.split(",")
    let choice = options[random_int(0, options.length - 1)].trim();
    await send_message(`Eu escolhi... **${choice}**!`, msg, 'think');
}