import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { workBySlugQuery } from "@/sanity/lib/queries";
import ImageGallery from "@/components/ImageGallery";

export const revalidate = 0;

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await client.fetch(workBySlugQuery, { slug }).catch(() => null);
  if (!item) notFound();

  return (
    <div className="py-8">
      <div className="margin-px-1 mb-6">
        <h1 className="text-sm uppercase tracking-widest">{item.title}</h1>
        {item.client && <p className="text-xs opacity-60 mt-1">{item.client}</p>}
        {item.year && <p className="text-xs opacity-60">{item.year}</p>}
      </div>
      {item.images?.length > 0 && (
        <ImageGallery images={item.images} alt={item.title} />
      )}
    </div>
  );
}
