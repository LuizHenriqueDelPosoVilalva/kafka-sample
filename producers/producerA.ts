import { producers } from '../config/index.ts';

(async (): Promise<void> => {
  try {
    console.clear()
    console.log("Enviando dados para o kafka")
    await producers.connect()

    await producers.send({
      topic: 'topico_a',
      messages: [
        { key: 'message_from', value: 'ProducerA' },
        { key: 'time', value: new Date().toISOString() },
        { key: 'code', value: "{ Apple: 'iPhone 17 ProMax Sugerido pelo Matheus TCHOLA' }" },
      ],
    })

    await producers.disconnect()
    console.log("Dados enviados para o kafka")
  } catch (error) {
    console.error(error)
  }
})();
