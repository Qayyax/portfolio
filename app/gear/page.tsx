import type { Metadata } from "next";
import Link from "next/link";
import { FaAmazon, FaArrowLeft, FaYoutube } from "react-icons/fa6";
import { AMAZON_DISCLOSURE, GEAR_PHOTO_NOTE } from "@/app/_data_exports/gear";
import { YOUTUBE_URL } from "@/app/_data_exports/socials";
import Footer from "@/app/_ui/broadcast/Footer";
import GearCatalog from "@/app/_ui/broadcast/GearCatalog";

export const metadata: Metadata = {
  title: "My Gear | TifeLogs",
  description: "The supplements, gym equipment and gym wear Tife trains with in every TifeLogs video.",
};

export default function GearPage() {
  return (
    <>
      <header className="topbar">
        <Link href="/" className="topbar-name gear-back">
          <FaArrowLeft aria-hidden /> Tife Olatunji
        </Link>
        <div className="topbar-actions">
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="topbar-cta">
            <FaYoutube aria-hidden /> Subscribe
          </a>
        </div>
      </header>

      <main className="section gear-page">
        <div className="gear-hero">
          <p className="storefront-label">
            <FaAmazon aria-hidden /> What I train with
          </p>
          <h1>My Gear</h1>
          <p className="storefront-pitch">
            Everything behind the daily logs: the supplements I take, the equipment I lift with and the gym wear I
            film in. Tap any product to see it on Amazon.
          </p>
          <p className="gear-disclosure">{AMAZON_DISCLOSURE} {GEAR_PHOTO_NOTE}</p>
        </div>

        <GearCatalog />
      </main>

      <Footer />
    </>
  );
}
