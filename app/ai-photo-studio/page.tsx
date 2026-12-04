import Link from "next/link";
import { ArrowLeft, Sparkles, ShieldCheck, Clock3 } from "lucide-react";

export const metadata = { title: "AI Photo Studio", description: "AI-powered photo enhancement from Yaseen Studio. Launch details coming soon." };

export default function AIPhotoStudioPage() {
  return <main className="min-h-screen bg-[#eae8e1] text-[#171713] px-6 py-8 md:px-12 md:py-12 cinema-ai-page">
    <header className="mx-auto flex max-w-5xl items-center justify-between"><Link href="/" className="text-xs tracking-[.18em] font-semibold">YASEEN <span className="font-normal text-[#9b825b]">STUDIO</span></Link><Link href="/" className="flex items-center gap-2 text-xs tracking-widest"><ArrowLeft size={15}/> BACK HOME</Link></header>
    <section className="mx-auto max-w-5xl py-24 md:py-36">
      <p className="text-[10px] tracking-[.25em] text-[#9b825b]">A NEW WAY TO CREATE</p>
      <h1 className="mt-8 max-w-3xl font-serif text-6xl leading-[.98] tracking-tight md:text-8xl">Your photo.<br/><i className="font-normal text-[#9b825b]">A new perspective.</i></h1>
      <p className="mt-8 max-w-xl text-sm leading-8 text-[#77746c]">We’re preparing an AI photo experience for portraits, cinematic looks and background enhancements. It will be free for customers, with clear privacy controls.</p>
      <div className="mt-12 inline-flex items-center gap-3 border border-[#b69a65] px-5 py-4 text-[10px] font-semibold tracking-[.18em]"><Sparkles size={16}/> AI PHOTO STUDIO — COMING SOON</div>
      <div className="mt-20 grid gap-8 border-t border-[#c9c5b9] pt-8 md:grid-cols-3">
        <div><ShieldCheck className="text-[#9b825b]"/><h2 className="mt-4 font-serif text-2xl">Privacy first</h2><p className="mt-2 text-xs leading-6 text-[#77746c]">Uploads will be handled securely and scheduled for automatic deletion after 24 hours.</p></div>
        <div><Sparkles className="text-[#9b825b]"/><h2 className="mt-4 font-serif text-2xl">Creative styles</h2><p className="mt-2 text-xs leading-6 text-[#77746c]">Explore cinematic portraits, professional looks and subtle background enhancements.</p></div>
        <div><Clock3 className="text-[#9b825b]"/><h2 className="mt-4 font-serif text-2xl">Free to use</h2><p className="mt-2 text-xs leading-6 text-[#77746c]">The planned customer editing experience will be free, with sensible upload limits.</p></div>
      </div>
      <p className="mt-16 text-xs text-[#77746c]">For photography bookings in the meantime, <a className="underline decoration-[#b69a65] underline-offset-4" href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio%2C%20I%27d%20like%20to%20make%20a%20booking.">message Yaseen Studio on WhatsApp</a>.</p>
    </section>
  </main>;
}
