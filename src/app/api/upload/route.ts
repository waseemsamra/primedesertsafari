import { NextResponse } from "next/server";
import ImageKit from "imagekit";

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

    const res = await ik.upload({ file, fileName });
    return NextResponse.json({ url: res.url });
  } catch (err: any) {
    const message = err?.message || "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
