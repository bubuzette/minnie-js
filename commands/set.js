// addUser, deleteUser, status, set, card, deleteCard
const { con } = require("../database.js");
const { send_message, error_message, get_cmd_target } = require("./utils/utils.js");

exports.run = async (msg, content) => {
  // m!set <@fulaninho> vida 1000
  let target_id = await get_cmd_target(msg, content);
  if (!target_id) return;
  target_id = target_id + msg.guild.id;
  content = content.split(" ");
  content = content.length == 2 ? content : content.slice(1);
  let query;
  let attributes = {
    'vida' : 'hp',
    'poder' : 'str',
    'habs' : 'habs',
    'slots' : 'slots',
    'reputacao' : 'reputation',
    'tecnica' : 'technique',
    'estilo' : 'style',
    'combate' : 'combat',
    'imagem' : 'image',
    'cor' : 'color'
  }
  if (content.length < 2) {
    await send_message("Insira os dados da forma correta.", msg, 'error');
    return;
  }
  let attribute = attributes[content[0].toLowerCase()]
  if (["hp", "str", "habs", "slots",
       "technique", "reputation", "combat"].includes(attribute)) {
    if (isNaN(content[1])) {
      await send_message("Insira um número válido.", msg, 'error');
      return;
    }
    query = `UPDATE user SET user_${attribute} = user_${attribute} + ? WHERE user_id = '${target_id}'`;
    con.query(query, [content[1]], async (err, result) => {
        if (err) {
          await error_message(msg);
          return;
        }
      });
    await send_message("Seus status foram atualizados.", msg, 'check');
    return;

  } else if (["style", "image", "color"].includes(attribute)) {
      query = `UPDATE user SET user_${attribute} = ? WHERE user_id = '${target_id}'`
      con.query(query, [content[1]], async (err, result) => {
          if (err) {
            await error_message(msg);
            return;
          }
        });
      await send_message("Seus status foram atualizados.", msg, 'check');
      return;
  } else {
    console.log(attribute);
    await send_message("Insira um dos atributos!\n\n> *`vida, poder, habs, slots, reputacao, tecnica, combate, imagem, cor`*", msg, 'error');
  }
}