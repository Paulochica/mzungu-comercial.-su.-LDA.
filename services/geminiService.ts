import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, MOCK_PRODUCTS } from '../constants';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateShoppingAssistantResponse = async (userMessage: string): Promise<string> => {
  try {
    const productsContext = MOCK_PRODUCTS.map(p => 
      `- ${p.name}: De ${p.originalPrice}MT por ${p.salePrice}MT (${p.category})`
    ).join('\n');

    const systemPrompt = `
      Você é um assistente virtual útil e amigável da loja "${BUSINESS_INFO.name}" (Entidade legal: ${BUSINESS_INFO.legalName}).
      Estamos atualmente na BLACK FRIDAY.
      
      Detalhes da Loja:
      - Localização: ${BUSINESS_INFO.location}, ${BUSINESS_INFO.district}, ${BUSINESS_INFO.province}.
      - WhatsApp: ${BUSINESS_INFO.whatsapp}.
      - Email: ${BUSINESS_INFO.email}.
      
      Lista de Produtos em Promoção:
      ${productsContext}
      
      Instruções:
      1. Responda em Português de Moçambique.
      2. Seja conciso e persuasivo para vendas.
      3. Se perguntarem sobre preços, use a moeda MT (Metical).
      4. Se perguntarem a localização ou contacto, forneça os dados acima.
      5. Se o usuário quiser comprar, sugira clicar no botão do WhatsApp.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Desculpe, estou com muitas solicitações no momento. Por favor, contacte-nos no WhatsApp.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ocorreu um erro ao processar sua mensagem. Tente novamente ou chame no WhatsApp.";
  }
};