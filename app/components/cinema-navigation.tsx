"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, MessageCircle } from "lucide-react";

const links = [["Studio","/about"],["Stories","/#stories"],["Films","/films"],["Services","/services"],["AI Studio","/ai-photo-studio"],["Contact","/contact"]];
export default function CinemaNavigation() {
  const [open,setOpen] = useState(false);
  return <header className="cinema-global-nav">
    <Link className="cinema-global-brand" href="/">YASEEN <i>STUDIO</i></Link>
    <nav className="cinema-global-links">{links.slice(0,5).map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</nav>
    <Link className="cinema-global-cta" href="/contact">LET’S TALK <ArrowUpRight size={15}/></Link>
    <button className="cinema-global-menu-button" type="button" onClick={()=>setOpen(!open)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <div className={open?"cinema-global-overlay is-open":"cinema-global-overlay"} aria-hidden={!open}>
      <div className="cinema-global-overlay-inner"><span>YASEEN STUDIO · EXPLORE</span>
        {links.map(([label,href],i)=><Link key={label} href={href} onClick={()=>setOpen(false)}><small>0{i+1}</small>{label}<ArrowUpRight/></Link>)}
        <a className="cinema-global-whatsapp" href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%27d%20like%20to%20enquire." target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>START A WHATSAPP ENQUIRY <MessageCircle/></a>
        <small className="cinema-global-location">TORANAGALLU · BELLARY · KARNATAKA</small>
      </div>
    </div>
  </header>;
}
