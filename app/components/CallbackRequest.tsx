"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, PhoneCall } from "lucide-react";

type Props = { service?: string; compact?: boolean };

export default function CallbackRequest({ service = "General enquiry", compact = false }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("Any time");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = phone.replace(/\\D/g, "");
    if (name.trim().length < 2) { setError("Please enter your name."); return; }
    if (digits.length < 10 || digits.length > 13) { setError("Please enter a valid phone number."); return; }
    setError("");
    const message = [
      "CALLBACK REQUEST — YASEEN STUDIO",
      "Name: " + name.trim(),
      "Phone: " + phone.trim(),
      "Service: " + service,
      "Preferred time: " + preferredTime,
      note.trim() ? "Details: " + note.trim() : "",
      "Please call me back. Thank you."
    ].filter(Boolean).join("\\n");
    window.open("https://wa.me/918105201654?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }

  return <form className={compact ? "callback-form callback-compact" : "callback-form"} onSubmit={submit}>
    <div className="callback-heading"><span><PhoneCall size={16}/> REQUEST A CALL</span><p>Leave your details and we’ll receive your callback request on WhatsApp.</p></div>
    <label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" autoComplete="name" required/></label>
    <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" autoComplete="tel" required/></label>
    <label>Best time to call<select value={preferredTime} onChange={e => setPreferredTime(e.target.value)}><option>Any time</option><option>Morning (9 AM – 12 PM)</option><option>Afternoon (12 PM – 4 PM)</option><option>Evening (4 PM – 8 PM)</option></select></label>
    <label>Anything we should know? <span className="optional-label">OPTIONAL</span><textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Tell us briefly about your plans..." rows={3}/></label>
    {error && <p className="callback-error" role="alert">{error}</p>}
    <button type="submit">SEND CALLBACK REQUEST <ArrowUpRight size={16}/></button>
    <small>By submitting, you agree that the studio may contact you about this enquiry.</small>
  </form>;
}
