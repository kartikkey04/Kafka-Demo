const {kafka} = require('./client.js');

async function init() {
    const consumer = kafka.consumer({ groupId: 'rider-group' });
    await consumer.connect();
    console.log('Consumer connected.'); 

    await consumer.subscribe({ topic: 'rider-updates', fromBeginning: true });
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`Received message: ${message.value.toString()} from topic: ${topic}`);
        }
    });
    console.log('Consumer is running and listening for messages.');
}

init().catch(console.error);