const { Kafka } = require('kafkajs');

exports.kafka = new Kafka({
    clientId: 'admin-client',
    brokers: ['172.19.0.1:9092'],
  })