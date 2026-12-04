import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "@cf/black-forest-labs/flux-2-klein-4b";
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  // Reject oversized multipart requests before parsing when Content-Length is available.
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "Please use an image smaller than 4 MB." }, { status: 413 });
  }

  if (!accountId || !/^[a-f0-9]{32}$/i.test(accountId) || !apiToken) {
    return NextResponse.json(
      { error: "The AI Photo Studio is not connected yet. Please try again later." },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Please select a valid photo." }, { status: 400 });
  }

  const photo = formData.get("photo");
  const prompt = formData.get("prompt");

  if (!(photo instanceof File)) {
    return NextResponse.json({ error: "Please choose a photo to edit." }, { status: 400 });
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
    return NextResponse.json({ error: "Use a JPG, PNG or WebP image." }, { status: 415 });
  }

  if (photo.size === 0 || photo.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Please use an image smaller than 4 MB." }, { status: 413 });
  }

  // Verify file signatures instead of trusting the browser-provided MIME type.
  const header = new Uint8Array(await photo.slice(0, 12).arrayBuffer());
  const isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47 &&
    header[4] === 0x0d && header[5] === 0x0a && header[6] === 0x1a && header[7] === 0x0a;
  const isWebp = header[0] === 0x52 && header[1] === 0x49 && header[2] === 0x46 && header[3] === 0x46 &&
    header[8] === 0x57 && header[9] === 0x45 && header[10] === 0x42 && header[11] === 0x50;
  if (!isJpeg && !isPng && !isWebp) {
    return NextResponse.json({ error: "That file does not appear to be a valid JPG, PNG or WebP image." }, { status: 415 });
  }

  if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.trim().length > 600) {
    return NextResponse.json({ error: "Please choose a style or enter a short editing instruction." }, { status: 400 });
  }

  const upstreamForm = new FormData();
  upstreamForm.append("prompt", prompt.trim());
  upstreamForm.append("input_image_0", photo, photo.name || "photo.png");
  upstreamForm.append("width", "768");
  upstreamForm.append("height", "768");

  let upstream: Response;
  try {
    upstream = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${apiToken}` },
        body: upstreamForm,
        cache: "no-store",
        signal: AbortSignal.timeout(55_000),
      },
    );
  } catch {
    return NextResponse.json(
      { error: "The image service took too long to respond. Please try again." },
      { status: 504 },
    );
  }

  const payload = await upstream.json().catch(() => null) as
    | { success?: boolean; errors?: Array<{ message?: string }>; result?: { image?: string } }
    | null;

  if (!upstream.ok || !payload?.success || !payload.result?.image) {
    const message = payload?.errors?.[0]?.message;
    return NextResponse.json(
      { error: message || "The image could not be processed. Please try again later." },
      { status: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502 },
    );
  }

  const encoded = payload.result.image.replace(/^data:image\/\w+;base64,/, "");
  let imageBytes: Buffer;
  try {
    imageBytes = Buffer.from(encoded, "base64");
  } catch {
    return NextResponse.json({ error: "The image service returned an invalid result." }, { status: 502 });
  }

  if (!imageBytes.length || imageBytes.length > 12 * 1024 * 1024) {
    return NextResponse.json({ error: "The generated image was not valid. Please try again." }, { status: 502 });
  }

  return new NextResponse(new Uint8Array(imageBytes), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
