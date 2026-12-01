import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from 'node:readline/promises';


dotenv.config();

const ai = new GoogleGenAI({apiKey : process.env.GEMINI_API_KEY});

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

console.log("========================================");
console.log("my AI chatbot");
console.log("========================================");
console.log("Type 'exit' to quit the chatbot.");

async function chat() {
while (true) {
    const Email = await rl.question("Enter the email content: ");

    if (Email.toLowerCase() === 'exit'){
        console.log("Gooodbye!");
        break;
    } 
    const interaction = await ai.interactions.create({
    model: "gemini-3.1-flash-lite",
    input: "you are an AI Email Spam Detection System Your task is to analyze email and classify them into one of these categories1.SPAM2.PHISHING3.LEGITIMATEAnalyse the following1.Sender information.2.Subject line3.email content4.Suspicious links5.Urgency or threatening language6.Request for password or personal information7.Suspicious attachmentReturn the result in this format:Email classification:Risk Level:Low/Medium/HighReasons:1.2.3.Recommended Action: " +Email
    });
    console.log("Bot: ",interaction.output_text);
    }
    rl.close();
}
                      
chat();