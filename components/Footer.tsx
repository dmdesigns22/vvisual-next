"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    footer.classList.remove("footer--not-loaded");
    const logo = footer.querySelector<HTMLElement>(".footer__logo");
    const copy = footer.querySelector<HTMLElement>(".footer__copy");
    if (logo) {
      setTimeout(() => {
        logo.style.opacity = "1";
        logo.style.transform = "translateX(0)";
      }, 400);
    }
    if (copy) {
      setTimeout(() => {
        copy.style.opacity = "1";
        copy.style.transform = "translateX(0)";
      }, 400);
    }
  }, []);

  return (
    <footer className="footer footer--not-loaded" ref={footerRef}>
      <div className="footer__wrapper">
        <Link href="/" className="footer__logo">
          Serena Congiu
        </Link>
        <p className="footer__copy">
          © {new Date().getFullYear()} Serena Congiu
        </p>
      </div>
    </footer>
  );
}
