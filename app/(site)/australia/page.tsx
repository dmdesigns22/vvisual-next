import { client } from "@/sanity/lib/client";
import { locationPageQuery } from "@/sanity/lib/queries";
import LocationPage from "@/components/LocationPage";

export const revalidate = 0;

export default async function AustraliaPage() {
  const data = await client.fetch(locationPageQuery, { location: "Australia" }).catch(() => null);
  return <LocationPage data={data} />;
}
