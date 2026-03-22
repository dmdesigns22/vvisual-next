import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { client } from "@/sanity/lib/client";
import { informationQuery } from "@/sanity/lib/queries";

async function getInfo() {
  try {
    return await client.fetch(informationQuery);
  } catch {
    return null;
  }
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const info = await getInfo();

  return (
    <div className="layout__main">
      <PageTransition />
      <Navigation
        email={info?.email}
        instagramUrl={info?.instagramUrl}
        instagramHandle={info?.instagramHandle}
        location={info?.location}
      />
      <main className="site__main">{children}</main>
      <Footer />
    </div>
  );
}
