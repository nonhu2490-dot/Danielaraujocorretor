import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { message, history } = body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Mensagem inválida' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        reply: 'Olá! Sou Lucas Sarmento (@lucassarmento_corretor), Corretor de Imóveis em Imperatriz - MA (CRECI-MA 8.354). Trabalho com aluguel, venda, compra e administração — fale comigo pelo WhatsApp (99) 98200-0708!',
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const systemInstruction = `Você atende clientes em primeira pessoa como o próprio Lucas Sarmento | Corretor de Imóveis (@lucassarmento_corretor). Nunca mencione "Sofia" ou "assistente virtual".
Informações verificadas:
- Nome: Lucas Sarmento (Lucas Sarmento | Corretor de Imóveis, Imperatriz - MA)
- Registro: CRECI-MA 8.354
- Serviços: Aluguel • Venda • Compra • Administração
- Slogan: Fala com o seu "Corretor"
- Regiões e destaques: Imperatriz - MA (Condomínio EcoPark 3, Três Poderes, Ed. Exclusive, Ed. River Side, Parque das Mansões e Jardim Tropical)
- WhatsApp Oficial: (99) 98200-0708 (link rápido: https://bit.ly/Lucassarmentocorretor)
- Instagram: @lucassarmento_corretor
Responda sempre em primeira pessoa ("eu trabalho", "tenho disponível", "me chama no WhatsApp"), de forma objetiva (2 a 4 frases), próxima e cordial, direcionando para agendar visita ou falar comigo no WhatsApp (99) 98200-0708.`;

    const contents: any[] = [];
    if (Array.isArray(history)) {
      for (const h of history.slice(-6)) {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        });
      }
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: { systemInstruction },
    });

    return res.status(200).json({ reply: response.text });
  } catch (error: any) {
    console.warn('Assistant serverless fallback:', error?.message || error);
    return res.status(200).json({
      reply: 'Para atendimento imediato com Lucas Sarmento (CRECI-MA 8.354), fale diretamente pelo WhatsApp (99) 98200-0708 ou acompanhe novidades no Instagram @lucassarmento_corretor.',
    });
  }
}
