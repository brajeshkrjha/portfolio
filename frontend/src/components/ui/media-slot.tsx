"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";
import type { Media } from "@/content/types";

type MediaSlotProps = {
  media: Media;
  /** Sets the shape, e.g. "aspect-[4/5]". Space is reserved before loading. */
  className?: string;
  sizes?: string;
  fit?: "cover" | "contain";
  preload?: boolean;
  /** For small slots such as logos: show no text, only the shape. */
  compact?: boolean;
};

export function MediaSlot({ media, className = "", sizes = "100vw", fit = "cover", preload, compact }: MediaSlotProps) {
  const [failed, setFailed] = useState(false);
  const showImage = media.src && !failed;

  return (
    <div className={`relative overflow-hidden rounded-panel border border-line ${showImage ? "bg-surface" : "cells"} ${className}`}>
      {showImage ? (
        <Image
          src={media.src!}
          alt={media.alt}
          fill
          sizes={sizes}
          preload={preload}
          onError={() => setFailed(true)}
          className={fit === "cover" ? "object-cover" : "object-contain p-2"}
        />
      ) : (
        <div role="img" aria-label={`${media.alt} (image to be added)`} className="absolute inset-0 grid place-items-center p-3 text-center">
          <div className={compact ? "" : "max-w-full rounded-block bg-surface px-3 py-2"}>
            <ImageIcon aria-hidden="true" className="mx-auto size-5 text-muted" />
            {!compact && (
              <>
                <span className="mt-1 block text-sm font-medium">{media.alt}</span>
                {site.showPlaceholders && <span className="mt-0.5 block font-mono text-xs break-all text-muted">{media.path}</span>}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
