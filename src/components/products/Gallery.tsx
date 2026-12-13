
"use client";

import { useState } from "react";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl border border-navy/10 bg-mist text-sm text-charcoal/60">
        No images available
      </div>
    );
  }

  const current = Math.min(index, images.length - 1);

  return (
    <div role="group" aria-label="Product image gallery">
      <div className="aspect-square overflow-hidden rounded-xl border border-navy/10 bg-mist p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[current]}
          alt={`${alt} (image ${current + 1} of ${images.length})`}
          referrerPolicy="no-referrer"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Product images">
          {images.map((src, i) => (
            <li key={`${src}-${i}`}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === current}
                className={`block aspect-square w-full overflow-hidden rounded-lg border-2 bg-mist p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 ${
                  i === current
                    ? "border-royal"
                    : "border-transparent hover:border-navy/30"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
