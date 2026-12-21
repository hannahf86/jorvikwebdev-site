/* =============================================================================
   COMPONENT: LatestTips (home)
   Homepage band showing the three most recent Tips & Tricks posts (shared data
   from lib/tips), with a link through to the full /tips-tricks page. Reuses the
   `tt-blog-card` design so it matches the Tips & Tricks listing exactly, and the
   `home-news` layout so it sits alongside the Latest news band.
   ============================================================================= */

import Link from "next/link";
import { getLatestTips } from "@/lib/tips";

export function LatestTips() {
  const posts = getLatestTips(3);
  return (
    <section className="home-news">
      <div className="tt-wrap">
        <h2 className="tt-sec-title">Latest <span className="tt-hl-g">tips</span></h2>
        <div className="div-block-15">
          {posts.map((p) => (
            <div className="tt-blog-card" key={p.href}>
              <div className="tt-blog-thumb">
                <img
                  src={p.img.src}
                  loading="lazy"
                  alt={p.img.alt ?? ""}
                  className="image-16"
                  {...(p.img.srcSet ? { srcSet: p.img.srcSet, sizes: p.img.sizes } : {})}
                />
              </div>
              <div className="tt-blog-body">
                <div className="tt-blog-meta">{p.category}</div>
                <h3 className="tt-blog-title">{p.title}</h3>
                <p className="tt-blog-excerpt">{p.excerpt}</p>
                <Link href={p.href} className="tt-blog-footer">
                  <span>Read more →</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="home-news-more">
          <Link href="/tips-tricks" className="btn-primary">See all tips →</Link>
        </div>
      </div>
    </section>
  );
}
