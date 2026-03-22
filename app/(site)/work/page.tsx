import WorkGrid from "@/components/WorkGrid";
import { client } from "@/sanity/lib/client";
import { workQuery } from "@/sanity/lib/queries";

export const revalidate = 0;

export default async function WorkPage() {
  const items = await client.fetch(workQuery).catch(() => []);
  return (
    <div className="py-8">
      <WorkGrid items={items} />
    </div>
  );
}
