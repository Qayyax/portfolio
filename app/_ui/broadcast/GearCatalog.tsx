"use client";

import { useState } from "react";
import { gear, gearCategories, type GearCategory } from "@/app/_data_exports/gear";
import GearCard from "./GearCard";

type Filter = "All" | GearCategory;

export default function GearCatalog() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...gearCategories];
  const shown = filter === "All" ? gearCategories : [filter];

  return (
    <>
      <div className="gear-filters gear-filters-sticky" role="group" aria-label="Filter gear">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className="gear-filter"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
            <span className="gear-count">
              {name === "All" ? gear.length : gear.filter((item) => item.category === name).length}
            </span>
          </button>
        ))}
      </div>

      {shown.map((category) => (
        <section key={category} className="gear-group" aria-labelledby={`gear-${category}`}>
          <h2 id={`gear-${category}`} className="gear-group-title">
            {category}
          </h2>
          <ul className="gear-grid">
            {gear
              .filter((item) => item.category === category)
              .map((item) => (
                <li key={item.asin}>
                  <GearCard item={item} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
