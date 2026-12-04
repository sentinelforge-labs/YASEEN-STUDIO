"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ImagePlus, LoaderCircle, Sparkles, WandSparkles } from "lucide-react";

const looks = [
  {
    id: "natural",
    name: "Natural portrait",
    prompt: "Carefully enhance this photograph with natural, realistic portrait retouching. Preserve the person's exact identity, facial features, skin tone, age, expression, clothing and pose. Improve gentle lighting, balanced colour and subtle detail. Do not reshape the face or create a different person.",
  },
  {
    id: "cinematic",
    name: "Cinematic warmth",
    prompt: "Give this photograph a refined cinematic warm-light treatment with soft golden-hour lighting, natural skin texture, tasteful contrast and elegant colour grading. Preserve the exact identity, face, expression, body, clothing and all important details of the original photograph.",
  },
  {
    id: "studio",
    name: "Clean studio look",
    prompt: "Transform the lighting and background into a clean, elegant professional studio portrait. Keep the same person, exact facial identity, expression, body proportions, clothing and pose. Use realistic soft studio lighting and a simple tasteful background.",
  },
];

export default function AIPhotoWorkbench() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [look, setLook] = useState(looks[0].id);
  const [extra, setExtra] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) { setPreview(""); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => () => { if (result) URL.revokeObjectURL(result); }, [result]);

  const chooseFile = (next: File | undefined) => {
    setError("");
    setResult((old) => { if (old) URL.revokeObjectURL(old); return ""; });
    if (!next) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(next.type)) {
      setError("Please choose a JPG, PNG or WebP image.");
      return;
    }
    if (next.size > 4 * 1024 * 1024) {
      setError("This photo is over 4 MB. Please choose a smaller image.");
      return;
    }
    setFile(next);
    setConsent(false);
  };

  const makeSmallImage = async (source: File) => {
    const bitmap = await createImageBitmap(source);
    const scale = Math.min(510 / bitmap.width, 510 / bitmap.height, 1);
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not prepare this image.");
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((value) => value ? resolve(value) : reject(new Error("Could not prepare the photo.")), "image/jpeg", 0.88);
    });
    return new File([blob], "studio-photo.jpg", { type: "image/jpeg" });
  };

  const editPhoto = async () => {
    if (!file || !consent) return;
    setBusy(true);
    setError("");
    setResult((old) => { if (old) URL.revokeObjectURL(old); return ""; });
    try {
      const prepared = await makeSmallImage(file);
      const chosen = looks.find((item) => item.id === look) || looks[0];
      const prompt = extra.trim()
        ? chosen.prompt + " Additional direction: " + extra.trim()
        : chosen.prompt;
      const body = new FormData();
      body.append("photo", prepared);
      body.append("prompt", prompt);
      const response = await fetch("/api/ai-photo-studio", { method: "POST", body, cache: "no-store" });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "The edit could not be completed. Please try again.");
      }
      const imageBlob = await response.blob();
      setResult(URL.createObjectURL(imageBlob));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    if (!result) return;
    const anchor = document.createElement("a");
    anchor.href = result;
    anchor.download = "yaseen-studio-ai-edit.png";
    anchor.click();
  };

  return (
    <section className="ai-workbench" id="try-ai-studio">
      <div className="ai-workbench-heading">
        <span>02 / TRY THE EXPERIENCE</span>
        <h2>A new way<br /><em>to see a portrait.</em></h2>
        <p>Choose a photo and a starting look. Your image is resized in your browser before being sent for AI editing.</p>
      </div>
      <div className="ai-workbench-grid">
        <div className="ai-workbench-controls">
          <button type="button" className="ai-upload-zone" onClick={() => inputRef.current?.click()}>
            {preview ? <img src={preview} alt="Your selected photo preview" /> : <><ImagePlus size={30} /><strong>CHOOSE A PHOTO</strong><span>JPG, PNG or WebP · Up to 4 MB</span></>}
          </button>
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="ai-file-input" onChange={(event) => chooseFile(event.target.files?.[0])} />
          <div className="ai-look-label">CHOOSE YOUR LOOK</div>
          <div className="ai-look-options">
            {looks.map((item) => <button key={item.id} type="button" className={look === item.id ? "selected" : ""} onClick={() => setLook(item.id)}>{item.name}</button>)}
          </div>
          <label className="ai-extra-label" htmlFor="ai-extra">OPTIONAL CREATIVE DIRECTION</label>
          <textarea id="ai-extra" value={extra} onChange={(event) => setExtra(event.target.value.slice(0, 180))} placeholder="e.g. softer background, gentle evening light..." maxLength={180} rows={3} />
          <label className="ai-consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>I have permission to use this photo and agree to send it to Cloudflare Workers AI for processing. The studio website does not save the uploaded photo.</span></label>
          <button type="button" className="ai-edit-button" disabled={!file || !consent || busy} onClick={editPhoto}>{busy ? <><LoaderCircle className="ai-spin" size={17} /> CREATING YOUR EDIT...</> : <><Sparkles size={17} /> CREATE MY EDIT</>}</button>
          {error && <p className="ai-workbench-error" role="alert">{error}</p>}
          <p className="ai-workbench-privacy">Please avoid uploading sensitive or private images. The photo is sent to Cloudflare for inference and is not stored by this site.</p>
        </div>
        <div className="ai-result-panel">
          {result ? <><img src={result} alt="AI edited photograph" /><div className="ai-result-actions"><span>YOUR AI-ASSISTED RESULT</span><button type="button" onClick={download}><ArrowDownToLine size={16} /> DOWNLOAD IMAGE</button></div></> : <div className="ai-result-empty"><WandSparkles size={34} /><span>YOUR RESULT WILL APPEAR HERE</span><p>Choose a photo and a look to begin.</p></div>}
        </div>
      </div>
    </section>
  );
}
