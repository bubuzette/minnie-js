const { con } = require("../database.js");
const { send_message, error_message, process_command } = require("./utils/utils.js");
exports.run = async (msg, command_name) => {
    let regex = /[^a-zA-Z0-9-_]/g;
    command_name = command_name.replace(regex, "");
    let query = `SELECT content FROM custom_commands WHERE command_name = ? AND id_server = ?`;
    con.query(query, [command_name, msg.guild.id], async (err, result) => {
        if (err) {
            console.log(err);
            await error_message(msg);
            return;
        }
        //if (!result[0]) return await send_message('Esse comando não existe!', msg, 'error', true);
        if (!result[0]) return;
        let [output, reply] = process_command(result[0].content, msg.author.id);
        await send_message(output, msg, 'none', reply);
    })
}