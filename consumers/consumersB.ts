import { type EachMessagePayload } from "kafkajs";
import { consumersA } from "../config/index.ts";

(async (): Promise<void> => {
    try {
        await consumersA.connect();

        await consumersA.subscribe({
            topic: "topico_a",
            fromBeginning: true,
        });

        await consumersA.run({
            eachMessage: async ({ topic, partition, message }: EachMessagePayload): Promise<void> => {
                const azul = `${topic} ${partition}`
                const key = message.key?.toString();
                const value = message.value?.toString();

                console.log(`${azul} ${key} ${value}`);
            }
        });
    } catch (error) {
        console.error(error)
    }
})();