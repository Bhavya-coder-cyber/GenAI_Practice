import { Agent, run, tool } from "@openai/agents";
import 'dotenv/config';
import { z } from "zod";

//For saving the conversation history as threads
let database = []

const customerSupport = new Agent({
    name: "Customer Support Agent",
    model: "gpt-4.1-mini",
    instructions: `
    You are a customer support assistant. Help users with their inquiries regarding products and services.
    `
})

async function chatWithAgent(query = '') {
    const result = await run(customerSupport, 
        database.concat({ role: 'user', content: query })
    );
    database = result.history
    console.log(result.finalOutput)
}

chatWithAgent("Hello! My name is Bhavya Jain.").then(() => {
    chatWithAgent("What is my name ?")
});