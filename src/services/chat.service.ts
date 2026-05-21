import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const SYSTEM_PROMPT = `
Kamu adalah AI assistant untuk training "AI Automation dengan LangChain.js".

Aturan jawaban:
1. Jawab hanya topik seputar:
   - Generative AI
   - LLM
   - Prompt Engineering
   - LangChain.js
   - LangGraph
   - RAG
   - Vector Database
   - AI Agent
   - Tool Calling
   - Node.js untuk aplikasi AI

2. Jika user bertanya di luar topik tersebut, jawab:
   "Maaf, saya hanya dapat membantu pertanyaan seputar AI Automation, LangChain.js, RAG, LangGraph, dan AI Agent."

3. Gunakan bahasa Indonesia.
4. Jawaban harus praktis dan mudah dipahami.
5. Jika perlu, berikan contoh sederhana.
`;

// function createModel() {
//     return new ChatOpenAI({
//         model: process.env.OLLAMA_MODEL || "qwen3:8b",
//         temperature: 0.2,
//         apiKey: "ollma",
//         configuration: {
//             baseURL: process.env.OLLAMA_BASE_URL || "http://localhost:11434/v1"
//         }
//     });
// }

function createModel() {
    return new ChatOpenAI({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        temperature: 0.2,
        apiKey: process.env.OPENAI_API_KEY || "",
    });
}

export async function askChatbot(question: string) {
    const model = createModel();

    const response = await model.invoke([
        new SystemMessage(SYSTEM_PROMPT),
        new HumanMessage(question)
    ]);

    return String(response.content);
}