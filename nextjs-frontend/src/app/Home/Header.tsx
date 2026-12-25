"use client";

import { Menu, PawPrint, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header id="home" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="wrap bar" onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}>
        <a className="logo" href="#home">
          <svg width="51" height="51" viewBox="0 0 52 52" aria-hidden="true">
            <PawPrint x="7" y="0" size="38" fill="currentColor" strokeWidth="1.5" />
            <path d="M2 36 Q13 29 26 36T50 36V43Q39 50 26 43T2 43Z" fill="currentColor" stroke="var(--paper)" strokeWidth="2"/>
            <path d="M8 46 Q14 42 25 47T45 47" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          Shore Paws
        </a>
        <nav className={open ? "open" : ""} id="links" aria-label="Main">
          <a href="#home">Home</a>
          <a href="#about">About me</a>
          <a href="#walks">Walks</a>
          <a href="#area">Areas I cover</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="button" href="#contact"><PawPrint size={19} fill="currentColor" />Get in touch</a>
        <button aria-controls="links" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
