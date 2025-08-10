const {kafka} = require('./client.js');

async function init() {
    const producer = kafka.producer();
    await producer.connect();
    console.log('Producer connected.');

    await producer.send({
        topic: 'rider-updates',
        messages: [
            { value: 'Rider 1 has been assigned to a new ride.' },
            { value: 'Rider 2 has completed their ride.' },
        ],
    });
    console.log('Messages sent to topic "rider-updates".'); 
    await producer.disconnect();
    console.log('Producer disconnected.');
}

init().catch(console.error);