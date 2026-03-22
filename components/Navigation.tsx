"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

interface NavigationProps {
  email?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  location?: string;
}

export default function Navigation({
  email = "serenacongiu.info@gmail.com",
  instagramUrl = "https://www.instagram.com/serena_congiu/",
  instagramHandle = "Instagram",
  location = "Milan, IT",
}: NavigationProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    nav.classList.remove("navigation--not-loaded");
    const items = nav.querySelectorAll<HTMLElement>(".navigation__left-buttons, .navigation__right-buttons");
    items.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateX(0)";
      }, 100 + i * 60);
    });
  }, []);

  return (
    <nav className="navigation navigation--not-loaded" ref={navRef}>
      <div className="navigation__wrapper">
        <div className="navigation__left-buttons navigation__home">
          <Link href="/" className={pathname === "/" ? "active" : ""}>
            <span>
              [&nbsp;&nbsp;]<span className="navigation__dot" />
            </span>{" "}
            Home
          </Link>
        </div>
        <div className="navigation__left-buttons navigation__info">
          <Link href="/information" className={pathname === "/information" ? "active" : ""}>
            <span>
              [&nbsp;&nbsp;]<span className="navigation__dot" />
            </span>{" "}
            Information
          </Link>
        </div>
        <div className="navigation__left-buttons navigation__projects">
          <Link href="/projects" className={pathname === "/projects" || pathname.startsWith("/projects/") ? "active" : ""}>
            <span>
              [&nbsp;&nbsp;]<span className="navigation__dot" />
            </span>{" "}
            Projects
          </Link>
        </div>
        <div className="navigation__left-buttons navigation__archive">
          <Link href="/archive" className={pathname === "/archive" ? "active" : ""}>
            <span>
              [&nbsp;&nbsp;]<span className="navigation__dot" />
            </span>{" "}
            Archive
          </Link>
        </div>
        <div className="navigation__right-buttons navigation__email">
          <a href={`mailto:${email}`} rel="noreferrer">
            Info[at]{email}
          </a>
        </div>
        <div className="navigation__right-buttons navigation__instagram">
          <a href={instagramUrl} target="_blank" rel="noreferrer">
            {instagramHandle || "Instagram"}
          </a>
        </div>
        <div className="navigation__right-buttons navigation__location">
          <p>{location}</p>
        </div>
      </div>
    </nav>
  );
}
