import ClientShell from "@/components/ClientShell";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ClientShell />
      <main className="pt-20 pb-16">{children}</main>
      <Footer />
    </>
  );
}
