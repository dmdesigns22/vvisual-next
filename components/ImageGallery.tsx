"use client";

import Image from "next/image";
import { useState } from "react";
import { urlFor } from "@/sanity/lib/image";

interface GalleryImage {
  asset: { _ref: string };
  hotspot?: object;
  crop?: object;
}

export default function ImageGallery({ images, alt }: { images: GalleryImage[]; alt: string }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-[var(--gutter)] margin-px-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setLightboxIndex(i)}
            className="block cursor-zoom-in border-0 p-0 bg-transparent"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={urlFor(img).width(800).height(1067).fit("crop").auto("format").url()}
                alt={`${alt} ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-sm bg-transparent border-0 cursor-pointer"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            Close
          </button>
          <button
            className="absolute left-4 text-white text-2xl bg-transparent border-0 cursor-pointer py-8 px-4"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i! > 0 ? i! - 1 : images.length - 1));
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <div className="relative w-full h-full max-w-4xl max-h-screen p-8">
            <Image
              src={urlFor(images[lightboxIndex]).width(1200).auto("format").url()}
              alt={`${alt} ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <button
            className="absolute right-4 text-white text-2xl bg-transparent border-0 cursor-pointer py-8 px-4"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i! < images.length - 1 ? i! + 1 : 0));
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
