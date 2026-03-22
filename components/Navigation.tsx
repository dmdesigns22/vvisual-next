import Link from "next/link";

interface NavigationProps {
  onMenuOpen: () => void;
  logoSvg?: string;
}

export default function Navigation({ onMenuOpen, logoSvg }: NavigationProps) {
  return (
    <nav className="fixed left-0 top-0 z-10 flex w-full justify-between py-6 margin-px-1">
      <Link href="/" aria-label="back to home" className="flex items-center cols-w-3">
        {logoSvg ? (
          <span
            className="h-[3rem] md:h-[1.2rem] block"
            dangerouslySetInnerHTML={{ __html: logoSvg }}
          />
        ) : (
          <span className="text-sm tracking-widest uppercase">Vvisual</span>
        )}
      </Link>
      <button
        onClick={onMenuOpen}
        aria-label="Open menu"
        className="flex flex-col justify-center gap-[5px] cursor-pointer bg-transparent border-0 p-0"
      >
        <span className="block w-6 h-px bg-black" />
        <span className="block w-6 h-px bg-black" />
      </button>
    </nav>
  );
}
