"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaArrowUpRightFromSquare, FaDumbbell, FaFlask, FaShirt } from "react-icons/fa6";
import { amazonLink, gearPhoto, type GearCategory, type GearItem } from "@/app/_data_exports/gear";

const icons: Record<GearCategory, IconType> = {
  Supplements: FaFlask,
  "Gym gear": FaDumbbell,
  "Gym wear": FaShirt,
};

// Shows a photo of this type of gear. If it fails to load, the card falls back to a category icon.
export default function GearCard({ item }: { item: GearItem }) {
  const [failed, setFailed] = useState(false);
  const Icon = icons[item.category];

  return (
    <a href={amazonLink(item.asin)} target="_blank" rel="noopener noreferrer sponsored" className="product">
      <span className={`product-photo gear-photo${failed ? " gear-photo-fallback" : ""}`}>
        {failed ? (
          <Icon aria-hidden className="gear-icon" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- already sized by the Unsplash CDN.
          <img
            src={gearPhoto(item)}
            alt={item.alt}
            loading="lazy"
            className="gear-img"
            onError={() => setFailed(true)}
          />
        )}
        <span className="product-tag">{item.owned ? "I use this" : "Top pick"}</span>
      </span>
      <span className="product-title">{item.name}</span>
      <span className="gear-note">{item.note}</span>
      <span className="gear-cta">
        View on Amazon <FaArrowUpRightFromSquare aria-hidden />
      </span>
    </a>
  );
}
