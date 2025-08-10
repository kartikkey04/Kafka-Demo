const { kafka } = require('./client.js');


async function init() {
    const admin = kafka.admin();
    await admin.connect();
    
    // Example: Create a topic
    await admin.createTopics({
        topics: [{ topic: 'rider-updates', numPartitions: 2 }],
    });
    
    console.log('Admin client initialized and topic created.');
    
    // Close the admin client when done
    await admin.disconnect();
}

init().catch(console.error);