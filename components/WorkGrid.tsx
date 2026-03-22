import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

interface WorkItem {
  _id: string;
  title: string;
  slug: { current: string };
  client?: string;
  year?: number;
  coverImage: { asset: { _ref: string } };
}

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-[var(--gutter)] margin-px-1">
      {items.map((item) => (
        <Link key={item._id} href={`/work/${item.slug.current}`} className="group block">
          <div className="relative overflow-hidden aspect-[3/4]">
            <Image
              src={urlFor(item.coverImage).width(800).height(1067).fit("crop").auto("format").url()}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="mt-2">
            <p className="text-xs tracking-wide uppercase">{item.title}</p>
            {item.client && <p className="text-xs opacity-60">{item.client}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}
