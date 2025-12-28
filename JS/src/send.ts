import amqp from "amqplib/callback_api.js"

var channelInstance : any = null;
const queue = 'hello';

const CreateChannel = () => {
    amqp.connect('amqp://localhost', function(error0, connection) {
        if (error0) {
            throw error0;
        }
        connection.createChannel(function(error1, channel) {
            if (error1) {
                throw error1;
            }

            if(channel) {
                channel.assertQueue(queue, {
                    durable: false
                });
                setChannalInstance(channel);
            }
        });
    });
}

const setChannalInstance = (instance) => {
    channelInstance = instance;
}

export const SendToQueue = (msg: string) => {    
    if(channelInstance) channelInstance.sendToQueue(queue, Buffer.from(msg));
}

export default CreateChannel; 