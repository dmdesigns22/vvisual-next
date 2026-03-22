import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { pageBySlugQuery } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";

export const revalidate = 0;

export default async function GenericPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await client.fetch(pageBySlugQuery, { slug }).catch(() => null);
  if (!page) notFound();

  return (
    <div className="margin-px-1 py-8 max-w-2xl">
      <h1 className="text-sm uppercase tracking-widest mb-6">{page.title}</h1>
      {page.body && (
        <div className="text-xs leading-relaxed">
          <PortableText value={page.body} />
        </div>
      )}
    </div>
  );
}
