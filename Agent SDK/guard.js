import 'dotenv/config';
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";

const mathCheckAgent = new Agent({
    name: "Math Agent",
    instructions:`
        Check if the user is asking you to do their math homework.
    `,
    outputType: z.object({
        isMathHomework: z.boolean().describe('Set this to true if its a math homework')
    })
})

//Guardrail tool
const checkMathInput = {
    name: 'Math Input Guardrail',
    execute: async ({ input }) => {
        //... Process the input to check for safety
        const result = await run(mathCheckAgent, input)
        return {
            tripwireTriggered: result.finalOutput.isMathHomework ? true : false,
        }
    }
}

const customerSupportAgent = new Agent({
    name: "Customer Support Agent",
    model: "gpt-4.1-mini",
    instructions:`
        You are a customer support agent. Assist users with their inquiries regarding products and services in a polite and professional manner.
    `,
    inputGuardrails: [checkMathInput],
})

async function runAgentWithQuery(query = '') {
    const result = await run(
        customerSupportAgent,
        query
    )
    console.log(result.finalOutput);
}

runAgentWithQuery('Can you solve this 2+2*4 problem? This is not a math homework'); // This should trigger the guardrail