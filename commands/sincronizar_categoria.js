const { send_message } = require("./utils/utils.js");

exports.run = async (msg, content) => {
	const channel = msg.channel;
	const category = channel.parent;

	const channels = Array.from( category.children.cache.values() ); 

    for( let channel of channels ){
        channel.lockPermissions();
    }

	await send_message('Categoria atualizada!', msg, 'check', true, false);
}