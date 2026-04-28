"use client";

import { useState, useEffect } from "react";
import gsap from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Prevent scrolling when menu is open
      document.body.style.overflow = "hidden";
      
      // Animate menu in
      gsap.to(".mobile-menu", {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.fromTo(".mobile-link", 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out", delay: 0.1 }
      );
    } else {
      // Re-enable scrolling
      document.body.style.overflow = "auto";
      
      // Animate menu out
      gsap.to(".mobile-menu", {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.3,
        ease: "power2.in"
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Desktop & Mobile Header Bar */}
      <header className="sticky top-4 md:top-6 z-50 flex items-center justify-between px-6 py-3 w-[95%] md:w-[90%] max-w-5xl rounded-full mt-4 mx-auto border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.3)] bg-slate-950/20 backdrop-blur-md">
        <div className="text-xl font-bold text-white tracking-tighter">CS Portfolio</div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-slate-300 font-medium hover:text-white font-space-grotesk tracking-tight hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-3 py-1 rounded-full" href="#about">About</a>
          <a className="text-slate-300 font-medium hover:text-white font-space-grotesk tracking-tight hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-3 py-1 rounded-full" href="#skills">Skills</a>
          <a className="text-slate-300 font-medium hover:text-white font-space-grotesk tracking-tight hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-3 py-1 rounded-full" href="#projects">Projects</a>
          <a className="text-slate-300 font-medium hover:text-white font-space-grotesk tracking-tight hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-3 py-1 rounded-full" href="#experience">Experience</a>
          <a className="text-slate-300 font-medium hover:text-white font-space-grotesk tracking-tight hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-3 py-1 rounded-full" href="#contact">Contact</a>
        </nav>

        {/* Resume Button (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center gap-4">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hidden md:block text-primary dark:text-primary font-space-grotesk tracking-tight font-medium hover:scale-105 hover:bg-white/5 transition-all duration-300 active:scale-95 px-4 py-2 border border-primary/30 rounded-full bg-primary/10">Resume</a>
          
          <button 
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">{isOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <div className="mobile-menu fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl opacity-0 pointer-events-none flex flex-col justify-center items-center">
        <nav className="flex flex-col items-center gap-8">
          <a className="mobile-link text-3xl font-space-grotesk font-bold text-on-surface hover:text-primary transition-colors" href="#about" onClick={closeMenu}>About</a>
          <a className="mobile-link text-3xl font-space-grotesk font-bold text-on-surface hover:text-primary transition-colors" href="#skills" onClick={closeMenu}>Skills</a>
          <a className="mobile-link text-3xl font-space-grotesk font-bold text-on-surface hover:text-primary transition-colors" href="#projects" onClick={closeMenu}>Projects</a>
          <a className="mobile-link text-3xl font-space-grotesk font-bold text-on-surface hover:text-primary transition-colors" href="#experience" onClick={closeMenu}>Experience</a>
          <a className="mobile-link text-3xl font-space-grotesk font-bold text-on-surface hover:text-primary transition-colors" href="#contact" onClick={closeMenu}>Contact</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="mobile-link mt-8 text-primary font-space-grotesk font-bold text-xl px-8 py-3 border border-primary/30 rounded-full bg-primary/10 inline-block text-center" onClick={closeMenu}>Download Resume</a>
        </nav>
      </div>
    </>
  );
}
