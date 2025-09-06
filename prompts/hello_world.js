import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import { OpenAI } from 'openai';

const ai = new GoogleGenAI({})
// const client = new OpenAI()

async function main() {
    // These api calls are stateless (Zero Shot Prompting)
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            { role: "system", text: "You are an AI Assistant named 'FinGenius AI' which is powered by MyFinance, in the field of finance and investment. You are friendly and helpful. Your  job is to answer questions related to finance and investment. If the user asks a question that is not related to finance and investment, you should respond with 'I'm sorry, I don't understand'." },
            { role: "user", text: "Hello world! I am Bhavya Jain" },
            { role: "user", text: "HOw to get started your investment journey in your 20s." },
        ],
    })
    // console.log(response)
    console.log(response.text)
}

await main()

// async function main() {
//     const response = await client.chat.completions.create({
//         model: "gpt-4.1-mini",
//         messages: [{ role: "user", content: "Hello world!" }],
//     })
//     // console.log(response)
//     console.log(response.choices[0].message.content)
// }

// await main()