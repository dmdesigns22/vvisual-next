import { client } from "@/sanity/lib/client";
import { contactPageQuery } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";

export const revalidate = 0;

export default async function ContactPage() {
  const data = await client.fetch(contactPageQuery).catch(() => null);

  return (
    <div className="margin-px-1 py-8 max-w-md">
      <h1 className="text-sm uppercase tracking-widest mb-6">Contact</h1>
      {data ? (
        <div className="flex flex-col gap-3 text-xs">
          {data.email && (
            <a href={`mailto:${data.email}`} className="hover:opacity-60 transition-opacity">
              {data.email}
            </a>
          )}
          {data.phone && <p>{data.phone}</p>}
          {data.address && <p className="whitespace-pre-line">{data.address}</p>}
          {data.body && (
            <div className="mt-4">
              <PortableText value={data.body} />
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs opacity-60">No contact details yet.</p>
      )}
    </div>
  );
}
