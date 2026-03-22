import Hero from "@/components/Hero";
import { client } from "@/sanity/lib/client";
import { heroItemsQuery } from "@/sanity/lib/queries";

export const revalidate = 60;

async function getHeroItems() {
  try {
    return await client.fetch(heroItemsQuery);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const heroItems = await getHeroItems();

  return (
    <div className="home__main-scroller">
      <Hero items={heroItems} />
    </div>
  );
}
