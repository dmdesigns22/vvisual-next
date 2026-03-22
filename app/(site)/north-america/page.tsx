import { client } from "@/sanity/lib/client";
import { locationPageQuery } from "@/sanity/lib/queries";
import LocationPage from "@/components/LocationPage";

export const revalidate = 0;

export default async function NorthAmericaPage() {
  const data = await client.fetch(locationPageQuery, { location: "North America" }).catch(() => null);
  return <LocationPage data={data} />;
}
