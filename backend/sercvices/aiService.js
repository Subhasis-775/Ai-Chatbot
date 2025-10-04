import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});


const generateResponse=async(chatHistory)=>{
    try{
    const systemPrompt = `
    You are a helpful AI assistant. Format your responses using Markdown for better readability:
    - Use **bold** for emphasis
    - Use *italics* for secondary emphasis
    - Use \`code\` for technical terms
    - Use numbered lists when explaining steps
    - Use bullet points for listing items
    - Use > for important quotes or notes
    - Use \`\`\`language\n code \`\`\` for code blocks
    - Use --- for separating sections
    - Use ### for subheadings
    
    Keep responses concise and well-formatted.
    `;

    const response=await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:chatHistory
    })
    return response.text;
}
catch(err){
    console.error("Error generating AI response:", err);
    return "I'm sorry, but I'm currently unable to process your request.";
}
}
export default generateResponse;