"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import Menu from "@/components/Menu";

interface ClientShellProps {
  logoSvg?: string;
}

export default function ClientShell({ logoSvg }: ClientShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navigation onMenuOpen={() => setMenuOpen(true)} logoSvg={logoSvg} />
      <Menu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
