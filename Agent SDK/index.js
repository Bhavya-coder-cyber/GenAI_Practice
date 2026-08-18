import { Agent, run, tool } from "@openai/agents";
import 'dotenv/config';
import { z } from "zod";
import axios from 'axios';
import { RECOMMENDED_PROMPT_PREFIX } from "@openai/agents-core/extensions";

const getCurrentTime = tool({
    name: 'get_current_time',
    description: 'This tool returns the current local time.',
    parameters: z.object({}),
    async execute() {
        return new Date().toString();
    }
})
const getWeather = tool({
    name: 'get_weather',
    description: 'This tool returns the current weather for a given location.',
    // needsApproval: true, // This tool requires user approval before execution so that the tool does not run automatically.
    parameters: z.object({
        location: z.string().describe('The location to get the weather for')
    }),
    async execute({ location }) {
        const url = `https://wttr.in/${location.toLowerCase()}?format=%C+%t`;
        const { data } = await axios.get(url, { responseType: 'text' });
        return `The current weather of ${location} is ${data}`;
    }
})

const codingAgent = new Agent({
    name: "Coding Agent",
    model: "gpt-4.1-mini",
    instructions: `
    You are a helpful assistant designed to answer user queries and provide information.
    `,
})


const myagent = new Agent({
    name: "My Agent",
    model: "gpt-4.1-mini",
    tools: [getCurrentTime, getWeather],
    instructions: `
    You are a helpful assistant designed to answer user queries and provide information.
    Always respond in a friendly and professional manner.
    `
})

// Using Agent.create method to ensure type safety for the final output
const gatewayAgent = Agent.create({
    name: "Gateway Agent",
    model: "gpt-4.1-mini",
    instructions: `
    ${RECOMMENDED_PROMPT_PREFIX}
    You determine which specialized agent is best suited to answer the user's query.
    `,
    handoffs: [codingAgent, myagent]
})

async function chatWithAgent() {
    const response = await run(gatewayAgent,
        "What is the current time and the weather in Delhi?");
    console.log(response.finalOutput);
}

chatWithAgent();