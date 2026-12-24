import Link from "next/link";
import { FaAmazon, FaArrowRight } from "react-icons/fa6";
import { AMAZON_DISCLOSURE, GEAR_PHOTO_NOTE, gear } from "@/app/_data_exports/gear";
import GearCard from "./GearCard";

const PREVIEW_COUNT = 8;

// Home page teaser: a shelf of gear I own, with the full catalogue on /gear.
export default function Gear() {
  const preview = gear.filter((item) => item.owned).slice(0, PREVIEW_COUNT);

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
          <Link href="/gear" className="button">
            See all my gear <FaArrowRight aria-hidden />
          </Link>
          <p className="gear-disclosure">{AMAZON_DISCLOSURE} {GEAR_PHOTO_NOTE}</p>
        </div>

        <ul className="storefront-shelf">
          {preview.map((item) => (
            <li key={item.asin}>
              <GearCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
