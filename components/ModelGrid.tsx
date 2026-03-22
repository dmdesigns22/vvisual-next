import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

interface Model {
  _id: string;
  name: string;
  slug: { current: string };
  category: string;
  coverImage: { asset: { _ref: string }; hotspot?: object; crop?: object };
}

export default function ModelGrid({ models }: { models: Model[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-[var(--gutter)] margin-px-1">
      {models.map((model) => (
        <Link key={model._id} href={`/models/${model.slug.current}`} className="group block">
          <div className="relative overflow-hidden aspect-[3/4]">
            <Image
              src={urlFor(model.coverImage).width(800).height(1067).fit("crop").auto("format").url()}
              alt={model.name}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <p className="mt-2 text-xs tracking-wide uppercase">{model.name}</p>
        </Link>
      ))}
    </div>
  );
}
