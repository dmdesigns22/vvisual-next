import Link from "next/link";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full flex justify-between py-4 margin-px-1 text-xs">
      <span>© {new Date().getFullYear()} Vvisual</span>
      <Link href="/policy" className="hover:opacity-60 transition-opacity">
        Privacy Policy
      </Link>
    </footer>
  );
}
