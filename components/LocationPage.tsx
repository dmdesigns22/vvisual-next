import ModelGrid from "@/components/ModelGrid";

interface LocationData {
  location: string;
  intro?: string;
  featuredModels?: Array<{
    _id: string;
    name: string;
    slug: { current: string };
    category: string;
    coverImage: { asset: { _ref: string } };
  }>;
}

export default function LocationPage({ data }: { data: LocationData | null }) {
  if (!data) {
    return <div className="margin-px-1 py-8 text-xs opacity-60">No content yet.</div>;
  }
  return (
    <div className="py-8">
      <div className="margin-px-1 mb-6">
        <h1 className="text-sm uppercase tracking-widest">{data.location}</h1>
        {data.intro && <p className="text-xs opacity-60 mt-2 max-w-md">{data.intro}</p>}
      </div>
      {data.featuredModels && data.featuredModels.length > 0 && (
        <ModelGrid models={data.featuredModels} />
      )}
    </div>
  );
}
