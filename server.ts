import express from 'express';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import { put } from '@vercel/blob';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Setup multer in-memory storage for handling file uploads (supports images, large videos, PDFs up to 120MB)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 120 * 1024 * 1024, // 120MB limit for high-res photos and videos
  },
});

// Initialize Gemini client with aistudio-build header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper to block loopback/private/metadata hosts in image proxy
function isSafeExternalImageUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// 0. Vercel Blob Direct Client Token Endpoint (Bypasses 4.5MB Vercel serverless payload limit for large videos & unlimited photos)
app.post('/api/blob-token', async (req, res) => {
  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      return res.status(503).json({
        error: 'Vercel Blob não configurado. Defina BLOB_READ_WRITE_TOKEN nas variáveis de ambiente do servidor.',
      });
    }
    const jsonResponse = await handleUpload({
      body: req.body as HandleUploadBody,
      request: req,
      token,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: [
          'image/*',
          'video/*',
          'application/pdf',
          'application/zip',
          'application/x-zip-compressed',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/vnd.ms-excel',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'text/plain',
          'text/csv',
        ],
        maximumSizeInBytes: 500 * 1024 * 1024,
        addRandomSuffix: true,
      }),
    });

    return res.status(200).json(jsonResponse);
  } catch (error: any) {
    console.error('Vercel Blob handleUpload failure:', error);
    return res.status(400).json({ error: error?.message || 'Erro ao gerar token do Vercel Blob' });
  }
});

// 1. Vercel Blob Upload Endpoint (Single File - Photos, Videos, Documents)
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }

    const token = process.env.BLOB_READ_WRITE_TOKEN;
    const cleanOriginalName = (req.file.originalname || 'upload.jpg')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_');
    const isVideo = req.file.mimetype?.startsWith('video/');
    const isImage = req.file.mimetype?.startsWith('image/');
    const folder = isVideo ? 'videos' : isImage ? 'fotos' : 'anexos';
    const filename = `lucas-sarmento/${folder}/${Date.now()}-${cleanOriginalName}`;

    if (token) {
      const blob = await put(filename, req.file.buffer, {
        access: 'public',
        addRandomSuffix: true,
        contentType: req.file.mimetype || (isVideo ? 'video/mp4' : isImage ? 'image/jpeg' : 'application/octet-stream'),
        token,
      });

      return res.json({
        success: true,
        url: blob.url,
        pathname: blob.pathname,
        storeId: process.env.BLOB_STORE_ID || undefined,
        provider: 'vercel-blob',
        fileType: isVideo ? 'video' : isImage ? 'image' : 'document',
        size: req.file.size,
      });
    }

    return res.status(503).json({
      error: 'Vercel Blob não configurado. Defina BLOB_READ_WRITE_TOKEN nas variáveis de ambiente do servidor.',
    });
  } catch (error: any) {
    console.error('Vercel Blob upload failure:', error);
    return res.status(500).json({
      error: error?.message || 'Falha no upload do arquivo para o Vercel Blob',
    });
  }
});

// 2. Vercel Blob Multiple Upload Endpoint (Up to 100 files simultaneously)
app.post('/api/upload/multiple', upload.array('files', 100), async (req, res) => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }

    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      return res.status(503).json({
        error: 'Vercel Blob não configurado. Defina BLOB_READ_WRITE_TOKEN nas variáveis de ambiente do servidor.',
      });
    }
    const uploadedUrls: string[] = [];

    for (const f of files) {
      const cleanOriginalName = (f.originalname || 'upload.jpg')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9._-]/g, '_');
      const isVideo = f.mimetype?.startsWith('video/');
      const isImage = f.mimetype?.startsWith('image/');
      const folder = isVideo ? 'videos' : isImage ? 'fotos' : 'anexos';
      const filename = `lucas-sarmento/${folder}/${Date.now()}-${cleanOriginalName}`;

      const blob = await put(filename, f.buffer, {
        access: 'public',
        addRandomSuffix: true,
        contentType: f.mimetype || (isVideo ? 'video/mp4' : isImage ? 'image/jpeg' : 'application/octet-stream'),
        token,
      });
      uploadedUrls.push(blob.url);
    }

    return res.json({
      success: true,
      urls: uploadedUrls,
      count: uploadedUrls.length,
      storeId: process.env.BLOB_STORE_ID || undefined,
      provider: 'vercel-blob',
    });
  } catch (error: any) {
    console.error('Multiple upload failure:', error);
    return res.status(500).json({
      error: error?.message || 'Falha no upload múltiplo para o Vercel Blob',
    });
  }
});

// 3. CORS Proxy for Watermarking external assets without canvas taint
app.get('/api/proxy-image', async (req, res) => {
  try {
    const imageUrl = req.query.url as string;
    if (!imageUrl) {
      return res.status(400).send('URL de imagem ausente');
    }

    const safeUrl = isSafeExternalImageUrl(imageUrl);
    if (!safeUrl) {
      return res.status(400).send('URL de imagem inválida ou não permitida');
    }

    const response = await fetch(safeUrl.toString());
    if (!response.ok) {
      return res.status(response.status).send('Erro ao buscar imagem externa');
    }

    const contentType = response.headers.get('content-type') || 'image/jpeg';
    if (!contentType.startsWith('image/')) {
      return res.status(400).send('Conteúdo retornado não é uma imagem');
    }
    const buffer = await response.arrayBuffer();

    res.setHeader('Content-Type', contentType);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(Buffer.from(buffer));
  } catch (error: any) {
    return res.status(500).send(error?.message || 'Erro no proxy');
  }
});

// 4. Endpoint for Direct Chat — Lucas Sarmento Persona
app.post('/api/assistant', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Mensagem inválida' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        reply: 'Olá! Sou Lucas Sarmento (@lucassarmento_corretor), Corretor de Imóveis em Imperatriz - MA (CRECI-MA 8.354). Trabalho com aluguel, venda, compra e administração — fale comigo pelo WhatsApp (99) 98200-0708!',
      });
    }

    const systemInstruction = `Você atende clientes em primeira pessoa como o próprio Lucas Sarmento | Corretor de Imóveis (@lucassarmento_corretor). Nunca mencione "Sofia" ou "assistente virtual".
Informações verificadas:
- Nome: Lucas Sarmento (Lucas Sarmento | Corretor de Imóveis, Imperatriz - MA)
- Registro: CRECI-MA 8.354
- Cidade / Atuação: Imperatriz - MA (Condomínio EcoPark 3, Três Poderes, Ed. Exclusive, Ed. River Side, Parque das Mansões e Jardim Tropical)
- Especialidades: Aluguel • Venda • Compra • Administração • Casas em condomínio fechado, apartamentos mobiliados porteira fechada e opções para famílias grandes
- Slogan: Fala com o seu "Corretor"
- WhatsApp Oficial: (99) 98200-0708 (link direto: https://bit.ly/Lucassarmentocorretor)
- Instagram: @lucassarmento_corretor
Suas funções:
1. Responder sempre em primeira pessoa ("eu trabalho", "tenho disponível", "posso te mostrar"), ajudando clientes a encontrar casas em condomínio fechado, apartamentos mobiliados e oportunidades de venda ou locação em Imperatriz - MA.
2. Esclarecer dúvidas sobre compra, venda, aluguel, permuta (carro e lote quando aplicável) e administração de imóveis.
3. Convidar o cliente a agendar visita ou falar diretamente comigo pelo WhatsApp (99) 98200-0708 ou Instagram @lucassarmento_corretor.
4. Mantenha respostas concisas (2 a 4 frases), consultivas, próximas e objetivas.`;

    const contents: any[] = [];
    if (Array.isArray(history)) {
      for (const h of history.slice(-6)) {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction,
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.warn('Gemini Assistant fallback:', error?.message || error);
    return res.json({
      reply: 'Perfeito! Para agilizar seu atendimento com Lucas Sarmento (CRECI-MA 8.354), fale diretamente no WhatsApp (99) 98200-0708 ou acompanhe novidades no Instagram @lucassarmento_corretor.',
    });
  }
});

// 5. Intelligent Client-Centric Real Estate Matching Endpoint
app.post('/api/smart-match', async (req, res) => {
  try {
    const { query, profile, properties } = req.body;

    if (!Array.isArray(properties) || properties.length === 0) {
      return res.status(400).json({ error: 'Lista de imóveis ausente' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        personalizedSummary: 'Filtramos os imóveis mais compatíveis com o seu perfil de moradia.',
        scoredPropertyIds: [],
      });
    }

    const condensedCatalog = properties.map((p: any) => ({
      id: p.id,
      title: p.title,
      type: p.propertyType,
      neighborhood: p.neighborhood,
      city: p.city,
      area: p.area,
      bedrooms: p.bedrooms,
      price: p.price,
      negotiationType: p.negotiationType,
      features: p.features?.slice(0, 6),
    }));

    const prompt = `Você é um consultor da equipe de Lucas Sarmento (@lucassarmento_corretor, CRECI-MA 8.354), Corretor de Imóveis em Imperatriz - MA. Principais regiões: EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical.
O cliente procura um imóvel com base nas seguintes características:
- Busca em Linguagem Natural: "${query || 'Não informada'}"
- Porte / Pessoas: "${profile?.peopleCount || 'Não informado'}"
- Perfil / Momento: "${profile?.lifeStage || (profile?.isStudent ? 'estudante' : 'Não informado')}"
- Preferência de uso: "${profile?.housingPreference || 'Não informado'}"
- Estilo / Necessidade operacional: "${profile?.lifestyle || 'Não informado'}"
- Prioridade de localização: "${profile?.locationPriority || 'Não informado'}"

Catálogo de Imóveis:
${JSON.stringify(condensedCatalog, null, 2)}

Sua tarefa:
1. Gere um resumo consultivo em 1 frase explicando o perfil identificado.
2. Para cada imóvel, atribua uma nota de compatibilidade (score entre 60 e 99) e uma frase curta em português explicando por que ele faz sentido (campo customReason).
Retorne ESTRITAMENTE um objeto JSON válido no formato:
{
  "personalizedSummary": "string",
  "scoredPropertyIds": [
    {
      "id": "string",
      "score": number,
      "customReason": "string"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.warn('AI matching fallback error:', err?.message || err);
    return res.json({
      personalizedSummary: 'Encontramos imóveis selecionados com base no que você busca.',
      scoredPropertyIds: [],
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer();
