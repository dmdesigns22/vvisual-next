import { client } from "@/sanity/lib/client";
import { locationPageQuery } from "@/sanity/lib/queries";
import LocationPage from "@/components/LocationPage";

export const revalidate = 0;

export default async function EuropePage() {
  const data = await client.fetch(locationPageQuery, { location: "Europe" }).catch(() => null);
  return <LocationPage data={data} />;
}
