import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return res.status(503).json({
      error: 'Vercel Blob não configurado. Defina BLOB_READ_WRITE_TOKEN nas variáveis de ambiente do servidor.',
    });
  }

  try {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as HandleUploadBody;

    const jsonResponse = await handleUpload({
      body,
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
        maximumSizeInBytes: 500 * 1024 * 1024, // 500MB for videos, high-res photos & PDFs
        addRandomSuffix: true,
      }),
    });

    return res.status(200).json(jsonResponse);
  } catch (error: any) {
    console.error('Vercel Blob handleUpload error:', error);
    return res.status(400).json({ error: error?.message || 'Erro ao gerar token de upload Vercel Blob' });
  }
}
