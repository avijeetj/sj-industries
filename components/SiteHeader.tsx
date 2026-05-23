"use client";

import { useEffect, useState } from "react";

const navItems = [
  ["Products", "#products"],
  ["Quality", "#quality"],
  ["Industries", "#industries"],
  ["Instagram", "#instagram"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`siteHeader ${isScrolled ? "scrolled" : ""}`}>
      <a className="brand" href="#home" aria-label="SJ Industries home">
        <span className="brandMark">
          <img src="/sj-homeware-logo.jpg" alt="" />
        </span>
        <span>
          <strong>SJ HOMEWARE</strong>
          <small>by SJ Industries</small>
        </span>
      </a>

      <button
        className="navToggle"
        type="button"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`nav ${isOpen ? "open" : ""}`}>
        {navItems.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setIsOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
