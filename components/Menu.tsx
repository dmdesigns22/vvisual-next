"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/australia", label: "Australia" },
  { href: "/europe", label: "Europe" },
  { href: "/north-america", label: "North America" },
  { href: "/contact", label: "Contact" },
];

export default function Menu({ isOpen, onClose }: MenuProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-white flex flex-col justify-center margin-px-1"
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        aria-label="Close menu"
        className="absolute top-6 right-[var(--margin)] bg-transparent border-0 cursor-pointer text-sm"
      >
        Close
      </button>
      <nav>
        <ul className="list-none m-0 p-0 flex flex-col gap-4">
          {menuLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={onClose}
                className="text-2xl md:text-4xl tracking-tight hover:opacity-60 transition-opacity"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
