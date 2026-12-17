/* ===== PAGE: Portfolio (/portfolio) ===== */

import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PortfolioGallery, type PortfolioGroup } from "@/components/sections/PortfolioGallery";

export const metadata = pageMetadata({
  title: "Portfolio | Jorvik Web Dev",
  description:
    "A look at recent website and app designs by Jorvik Web Dev. Click any design to see it full length.",
  path: "/portfolio",
});

/**
 * Portfolio groups. Each item is a full-length screenshot; clicking it opens a
 * lightbox. To add a design, drop its image in /public/images and add an entry.
 */
const GROUPS: PortfolioGroup[] = [
  {
    title: "Brochure websites",
    blurb: "Sites built to tell a story and bring people through the door.",
    items: [
      {
        src: "/images/portfolio-drowned-hare.webp",
        alt: "The Drowned Hare pub and rooms landing page design",
        caption: "The Drowned Hare, free house with rooms",
      },
      {
        src: "/images/portfolio-marginalia.webp",
        alt: "Marginalia bookshop and café landing page design",
        caption: "Marginalia, independent bookshop & café",
      },
      {
        src: "/images/portfolio-ninefold.webp",
        alt: "Ninefold gin distillery landing page design",
        caption: "Ninefold, small-batch gin distillery",
      },
      {
        src: "/images/portfolio-hollow-ash.webp",
        alt: "Hollow Ash dark sky glamping landing page design",
        caption: "Hollow Ash, dark sky glamping",
      },
      {
        src: "/images/portfolio-feelgood.webp",
        alt: "Feel Good Menopause landing page design",
        caption: "Feel Good Menopause, menopause education & training",
      },
      {
        src: "/images/portfolio-lucent.webp",
        alt: "Lucent biopharma medical affairs landing page design",
        caption: "Lucent, specialist medical expertise for biopharma",
      },
      {
        src: "/images/portfolio-youwillbe.webp",
        alt: "You Will Be CIC community arts landing page design",
        caption: "You Will Be CIC, creative community projects",
      },
      {
        src: "/images/portfolio-wardrobe.webp",
        alt: "The Beautiful Wardrobe Company landing page design",
        caption: "The Beautiful Wardrobe Company, bespoke fitted furniture",
      },
    ],
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="tt-hero">
        <div className="tt-wrap">
          <div className="tt-eyebrow">Portfolio</div>
          <h1 className="tt-hero-title">
            <span className="tt-hw tt-hw-w">A look at</span>
            <span className="tt-hw tt-hw-g">the work.</span>
          </h1>
          <p className="tt-hero-sub">
            A few recent website and app designs. Click any one to see it full length.
          </p>
        </div>
      </section>

      <section className="blog-sec-01">
        <div className="wrap">
          <div className="eyebrow">About this work</div>
          <h2 className="sec-title">
            Websites and apps, <span className="text-span-71">built around people</span>
          </h2>
          <p className="sec-intro">
            The work here spans small business websites, online shops and bespoke web apps, for
            clients in York and right across the UK. Some needed a simple, fast launch; others needed
            a content system, an online shop, or custom software built from scratch. What they all
            have in common is that each one was designed and built by one person, around the people
            who actually use it.
          </p>
          <p className="sec-intro">
            If you&apos;d like something similar, or you&apos;re not sure what you need yet,{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://calendly.com/hannah-jwd/30min"
              className="link-6"
            >
              book a free chat
            </a>{" "}
            and I&apos;ll talk you through the options. You can also read the full story behind{" "}
            <Link href="/work/mirian" className="link-6">
              Mirian, a debt tracker app
            </Link>{" "}
            and{" "}
            <Link href="/work/jwd-portal" className="link-6">
              my own client portal
            </Link>
            .
          </p>
        </div>
      </section>

      <PortfolioGallery groups={GROUPS} />
    </>
  );
}
