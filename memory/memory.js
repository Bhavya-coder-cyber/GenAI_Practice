import 'dotenv/config';
import OpenAI from 'openai';
import { Memory } from "mem0ai/oss";

const client = new OpenAI();

const config = {
  vectorStore: {
    provider: 'qdrant',
    config: {
      collectionName: 'memories',
      embeddingModelDims: 1536,
      host: 'localhost',
      port: 6333,
    },
  },
};

const mem = new Memory(config);

async function chat(query = '') {
    const memories = await mem.search(query, { userId: 'bj' })
    const memStr = memories.results.map((e) => e.memory).join('\n')

    const SYSTEM_PROMPT = `
    Context About User:
    ${memStr}
    `

    const response = await client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: query },
        ],
    })
    console.log(response.choices[0].message.content);
    console.log('Storing to memory...');
    await mem.add([
        { role: 'user', content: query },
        { role: 'assistant', content: response.choices[0].message.content },
    ], { userId: 'bj' })
    console.log('Stored!');
}
chat("What is my name and what is my dog's name?");
