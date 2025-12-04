import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage, Task, ShoppingItem, Transaction } from "../types";

// Initialize Gemini Client
// Note: In a real app, handle the missing key gracefully. 
// For this demo, we assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Você é o "CasaMestre Assistant", uma IA avançada especializada em gestão doméstica.
Seu tom é prestativo, organizado e profissional, mas acolhedor.
Você ajuda com organização de tarefas, planejamento de refeições, dicas financeiras e gestão de rotina.
Responda sempre em Português do Brasil.
Use formatação Markdown para deixar as respostas bonitas.
`;

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Desculpe, estou tendo dificuldades para conectar ao servidor da casa no momento. Tente novamente em instantes.";
  }
};

export const generateSmartShoppingList = async (prompt: string): Promise<ShoppingItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Crie uma lista de compras baseada neste pedido: "${prompt}". 
      Retorne apenas os itens necessários.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Nome do produto" },
              quantity: { type: Type.STRING, description: "Quantidade sugerida (ex: 1kg, 2 un)" },
              category: { type: Type.STRING, description: "Categoria (Hortifruti, Limpeza, etc)" },
            },
            required: ["name", "quantity", "category"]
          }
        }
      }
    });

    const jsonText = response.text || "[]";
    const rawItems = JSON.parse(jsonText);

    return rawItems.map((item: any, index: number) => ({
      id: `ai-${Date.now()}-${index}`,
      name: item.name,
      quantity: item.quantity,
      category: item.category,
      completed: false
    }));

  } catch (error) {
    console.error("Erro ao gerar lista:", error);
    throw new Error("Não foi possível gerar a lista.");
  }
};

export const suggestTasks = async (context: string): Promise<Partial<Task>[]> => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Sugira 3 a 5 tarefas domésticas importantes baseadas neste contexto: "${context}".`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                priority: { type: Type.STRING, enum: ["Alta", "Média", "Baixa"] }
              },
              required: ["title", "priority"]
            }
          }
        }
      });
  
      const jsonText = response.text || "[]";
      return JSON.parse(jsonText);
    } catch (error) {
      console.error("Erro ao sugerir tarefas:", error);
      return [];
    }
}

export const analyzeFinancials = async (transactions: Transaction[]): Promise<string> => {
  try {
    const dataStr = JSON.stringify(transactions);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analise estas transações financeiras da casa: ${dataStr}.
      
      Forneça um resumo curto contendo:
      1. Onde estamos gastando mais.
      2. Uma previsão simples de gasto para o próximo mês se o padrão continuar.
      3. Uma dica prática de economia baseada nos dados.
      
      Seja direto e use bullet points.`,
      config: {
        temperature: 0.5,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Erro na análise financeira:", error);
    return "Não foi possível analisar os dados financeiros no momento.";
  }
}