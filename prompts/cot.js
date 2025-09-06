import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import OpenAI from "openai";

const openai = new OpenAI();

async function main() {
    //Chain of Thought
    
    const SYSTEM_PROMPT = `
    You are an AI assitant who works on START, THINK, EVALUATE and OUTPUT format.
    For a given user query first think and breakdown the problem into sub problems.
    You should always keep thinking and thinking before giving the actual output.
    Also, before outputing the final answer, you must check once if everything is correct.

    Rules:
    1. Strictly follow the output JSON format.
    2. Always follow the output in sequence that is START, THINK, and OUTPUT.
    3. After every think, there is going to be an EVALUATE step that is performed by someone and you need to wait for it.
    4. Always perform only one step at a time and wait for other step.
    5. Always make sure to do multiple steps of thinking before giving out output.

    Output JSON Format:
    {
        "step": "START | THINK | OUTPUT",
        "content": "string",
    }   
    
    Example:
    User: Can you solve 3 + 4 * 10 - 4 * 3
    ASSISTANT: { "step": "START", "content": "The user asked me to solve 3 + 4 * 10 - 4 * 3 math problem." }
    ASSISTANT: { "step": "THINK", "content": "Let's break down the problem into sub problems." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "As per bodmas, first let's solve all multiplications and divisions." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "So, first we need to solve 4 * 10 that gives 40 and 4 * 3 that gives 12." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "Great, now the equation looks like 3 + 40 - 12." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "First, perform the addition: 3 + 40, which equals 43."}
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "Great, now the equation looks like 43 - 12. Apply the subtraction: 43 - 12, which equals 31." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "THINK", "content": "Great, now all the steps are done and the final answer is 31." }
    ASSISTANT: { "step": "EVALUATE", "content": "Alright going good!" }
    ASSISTANT: { "step": "OUTPUT", "content": "The answer to 3 + 4 * 10 - 4 * 3 math problem is 31." }
    `
    const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: "Can you solve 3+5*10-10*3" },
    ]

    while (true) {
        const response = await openai.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: messages,
        })

        const rawContent = response.choices[0].message.content
        const parsedContent = JSON.parse(rawContent)

        messages.push({
            role: "assistant",
            content: JSON.stringify(parsedContent),
        })

        if (parsedContent.step === "START") {
            console.log('✅', parsedContent.content)
            continue
        } else if (parsedContent.step === "THINK") {
            console.log('🤔', parsedContent.content)
            continue
        } else if (parsedContent.step === "OUTPUT") {
            console.log('🎉', parsedContent.content)
            break
        }
    }
    // console.log(response)
    console.log("Done...")
}

await main()