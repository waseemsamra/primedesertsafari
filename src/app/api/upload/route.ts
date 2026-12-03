import { NextResponse } from "next/server";
import ImageKit from "imagekit";

function base64ToBuffer(base64: string): Buffer {
  const base64Data = base64.replace(/^data:image\/[a-z]+;base64,/, '');
  return Buffer.from(base64Data, 'base64');
}

async function compressImageBuffer(buffer: Buffer, maxWidth = 1600, quality = 85): Promise<Buffer> {
  const sharp = await import('sharp').then(m => m.default);
  const metadata = await sharp(buffer).metadata();
  if (!metadata.width || metadata.width <= maxWidth) {
    return sharp(buffer).jpeg({ quality }).toBuffer();
  }
  return sharp(buffer)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .jpeg({ quality })
    .toBuffer();
}

export async function POST(req: Request) {
  try {
    const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

    if (!publicKey || !privateKey || !urlEndpoint) {
      return NextResponse.json({ error: "ImageKit is not configured. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT in environment variables." }, { status: 500 });
    }

    const ik = new ImageKit({ publicKey, privateKey, urlEndpoint });

    const { file, fileName } = await req.json();

    if (!file || !fileName) {
      return NextResponse.json({ error: "Missing file or fileName" }, { status: 400 });
    }

    let fileBuffer = base64ToBuffer(file);
    
    // Server-side fallback compression if file is too large (Vercel limit ~4.5MB base64 = ~3.4MB binary)
    if (fileBuffer.length > 3 * 1024 * 1024) {
      try {
        fileBuffer = await compressImageBuffer(fileBuffer);
      } catch (compressErr) {
        console.warn('Server-side compression failed:', compressErr);
      }
    }

    const base64Compressed = `data:image/jpeg;base64,${fileBuffer.toString('base64')}`;
    const res = await ik.upload({ file: base64Compressed, fileName: fileName.replace(/\.[^.]+$/, '.jpg') });
    return NextResponse.json({ url: res.url });
  } catch (err: any) {
    const message = err?.message || "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
