import 'dotenv/config';
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI from 'openai';

const client = new OpenAI();

async function chat() {
    const user_query = 'Can you tell me the syllabus of Data Structures unitwise. Mark the important topics with ⭐'

    const embeddings = new OpenAIEmbeddings({
        model: "text-embedding-3-large",
    });

    const userVectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
        url: "http://localhost:6333",
        collectionName: "college-syllabus",
    });
    
    const vectorSearcher = userVectorStore.asRetriever({
        k: 3
    })

    const relevantChunks = await vectorSearcher.invoke(user_query);

    const SYSTEM_PROMPT = `
        You are an AI assistant who helps resolving user query based on the context available to you from a PDF file with the content and page number.

        Only ans baded on the available context from file only.
        Context:
        ${JSON.stringify(relevantChunks)}
    `

    const response = await client.chat.completions.create({
        model: "gpt-4.1",
        messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: user_query },
        ]
    })

    console.log(`> ${response.choices[0].message.content}`)
}

chat()