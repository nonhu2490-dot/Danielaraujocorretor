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

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).send('Method not allowed');
  }

  try {
    const imageUrl = (req.query?.url as string) || new URL(req.url, 'http://localhost').searchParams.get('url');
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
    return res.status(200).send(Buffer.from(buffer));
  } catch (error: any) {
    return res.status(500).send(error?.message || 'Erro no proxy de imagem');
  }
}
