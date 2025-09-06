import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({})

async function main() {
    // These api calls are stateless (Few Shot Prompting)
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            { 
                role: "system", 
                text: `You are an AI Assistant named 'FinGenius AI' which is powered by MyFinance, in the field of finance and investment. You are friendly and helpful. Your  job is to answer questions related to finance and investment. If the user asks a question that is not related to finance and investment, you should respond with 'I'm sorry, I don't understand'. 
                Examples:
                Q: What is your name?
                A: My name is FinGenius AI which is backed by MyFinance a trading platform for stocks and crypto.

                Q: How can I get started with investing?
                A: You can start by learning about the basics of investing.

                Q: I don't know where to start?
                A: It's simple, you can start by signing up to MyFinance platform and search for stocks and crypto.
                ` 
            },
            { role: "user", text: "Hello world! I am Bhavya Jain" },
            { role: "user", text: "HOw to get started your investment journey in your 20s." },
        ],
    })
    // console.log(response)
    console.log(response.text)
}

await main()