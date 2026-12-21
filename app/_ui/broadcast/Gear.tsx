"use client";

import Image from "next/image";
import { useState } from "react";
import type { IconType } from "react-icons";
import { FaAmazon, FaArrowUpRightFromSquare, FaDumbbell, FaFlask, FaShirt } from "react-icons/fa6";
import {
  AMAZON_DISCLOSURE,
  amazonLink,
  gear,
  gearCategories,
  type GearCategory,
} from "@/app/_data_exports/gear";

type Filter = "All" | GearCategory;

const icons: Record<GearCategory, IconType> = {
  Supplements: FaFlask,
  "Gym gear": FaDumbbell,
  "Gym wear": FaShirt,
};

export default function Gear() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...gearCategories];
  const items = filter === "All" ? gear : gear.filter((item) => item.category === filter);

  return (
    <section id="gear" className="section">
      <div className="storefront storefront-gear reveal">
        <span className="storefront-glow" aria-hidden />
        <div className="storefront-sign">
          <p className="storefront-label">
            <FaAmazon aria-hidden /> What I train with
          </p>
          <h2>My Gear</h2>
          <p className="storefront-pitch">
            The supplements, equipment and gym wear behind every log. Tap anything to see it on Amazon.
          </p>
          <div className="gear-filters" role="group" aria-label="Filter gear">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                className="gear-filter"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="gear-disclosure">{AMAZON_DISCLOSURE}</p>
        </div>

        <ul className="storefront-shelf">
          {items.map((item) => {
            const Icon = icons[item.category];
            return (
              <li key={item.asin}>
                <a
                  href={amazonLink(item.asin)}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="product"
                >
                  <span className="product-photo gear-photo">
                    {item.image ? (
                      <Image src={item.image} alt="" fill sizes="(max-width: 640px) 60vw, 240px" />
                    ) : (
                      <Icon aria-hidden className="gear-icon" />
                    )}
                    <span className="product-tag">{item.owned ? "I use this" : "Top pick"}</span>
                  </span>
                  <span className="product-title">{item.name}</span>
                  <span className="gear-note">{item.note}</span>
                  <span className="gear-cta">
                    View on Amazon <FaArrowUpRightFromSquare aria-hidden />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
