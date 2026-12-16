import 'dotenv/config'
import { GoogleGenAI } from '@google/genai';


const ai = new  GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });



async function askGemini(prompt, systemInstruction = "You are a helpful general knowledge expert.") {
    try{
    const response = await ai.models.generateContent({
        model:'gemini-3.8-flash',
        contents: prompt,
        config: {
        systemInstruction,
        },

    })
    return response.text
}
catch(err){
    console.error('Request failed:', err.message)
    return null
}
}

const answer = await askGemini('who invented the television ?');

console.log(answer)