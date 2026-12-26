"use client";

import Image from "next/image";
import { useState } from "react";

/** Fills its parent. If the photo cannot load, a labelled tinted panel stays visible. */
export default function SafeImage({
  src,
  alt,
  sizes,
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-sand via-beige to-sage/50">
      {failed === src ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full items-center justify-center p-4 text-center font-serif text-lg text-charcoal/70"
        >
          {alt}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onError={() => setFailed(src)}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}
