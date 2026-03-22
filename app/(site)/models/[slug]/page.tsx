import { notFound } from "next/navigation";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { modelBySlugQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import ImageGallery from "@/components/ImageGallery";

export const revalidate = 0;

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = await client.fetch(modelBySlugQuery, { slug }).catch(() => null);
  if (!model) notFound();

  return (
    <div className="py-8">
      <div className="margin-px-1 mb-6">
        <h1 className="text-sm uppercase tracking-widest">{model.name}</h1>
        {model.category && <p className="text-xs opacity-60 mt-1">{model.category}</p>}
      </div>
      {model.images?.length > 0 ? (
        <ImageGallery images={model.images} alt={model.name} />
      ) : model.coverImage ? (
        <div className="margin-px-1">
          <div className="relative aspect-[3/4] max-w-sm">
            <Image
              src={urlFor(model.coverImage).width(800).auto("format").url()}
              alt={model.name}
              fill
              className="object-cover"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
