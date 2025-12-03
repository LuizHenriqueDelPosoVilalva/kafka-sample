import { Kafka, type Consumer, type KafkaConfig, logLevel,type Producer } from 'kafkajs';

const kafkaConfig: KafkaConfig = {
  logLevel: logLevel.NOTHING,
  brokers: ['localhost:9092']
};

const kafka = new Kafka(kafkaConfig);

const producers: Producer = kafka.producer();

const consumersA: Consumer = kafka.consumer({ groupId: 'blue' });
const consumersB: Consumer = kafka.consumer({ groupId: 'red' });
const consumersC: Consumer = kafka.consumer({ groupId: 'green' });

export {
  producers,
  consumersA,
  consumersB,
  consumersC
};
