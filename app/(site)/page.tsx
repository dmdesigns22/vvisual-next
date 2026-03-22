import ModelGrid from "@/components/ModelGrid";
import { client } from "@/sanity/lib/client";
import { homepageModelsQuery } from "@/sanity/lib/queries";

export const revalidate = 0;

export default async function HomePage() {
  const models = await client.fetch(homepageModelsQuery).catch(() => []);
  return (
    <div className="py-8">
      <ModelGrid models={models} />
    </div>
  );
}
