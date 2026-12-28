/* ===== COMPONENT: Services (home) - port of index.html <section id="services" class="sec-services"> ===== */

import "@/styles/vendor/pages/home-service-finder.css";

export function Services() {
  return (
    <section id="services" className="sec-services">
      <div className="wrap">
        <div className="eyebrow">Services &amp; pricing</div>
        <h2 className="sec-title">Honest prices, <span className="hl-green">on the website</span></h2>
        <p className="sec-intro">Like it&#x27;s totally normal. Because it should be. Pick a category and be confident in knowing every package comes with plain-English advice and zero pressure. New here? Read a full overview of my <a href="/web-design-york" className="link-6">web design and development in York</a>, or if you&#x27;re not sure what you need, try my <a href="/find-my-web-design-service" className="link-6">quick service finder</a>.</p>
        <div className="service-tabs">
          <div className="tab-btn tab-active tab-web">Web Design</div>
          <div className="tab-btn tab-digital">Digital Solutions</div>
          <div className="tab-btn tab-ux">User Experience</div>
          <div className="tab-btn tab-seo">SEO</div>
          <div className="tab-btn tab-maint">Maintenance</div>
        </div>
        <div className="tab-panels">
          <div className="tab-panel panel-active panel-web">
            <p className="panel-strap">From a speedy launch to a fully bespoke build, websites that look great and actually do their job.</p>
            <div className="price-grid-3">
              <div className="price-card">
                <h3 className="price-name"><a href="/services/fasttrack" className="price-name-link">FastTrack</a></h3>
                <p className="price-blurb">Need a site live in a week? This is the one.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£495</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Up to 5 pages</li>
                  <li className="price-li"><span className="tick-1">✓</span>On-page &amp; technical SEO</li>
                  <li className="price-li"><span className="tick-1">✓</span>Image optimisation</li>
                  <li className="price-li"><span className="tick-1">✓</span>One contact form</li>
                  <li className="price-li price-li-note">Copywriting &amp; content (you provide it, I build the moment it lands)</li>
                </ul>
                <a href="/services/fasttrack" className="btn-outline-ink svc-website">Choose FastTrack</a>
              </div>
              <div className="price-featured">
                <div className="price-tag">Most popular</div>
                <h3 className="price-name-g"><a href="/services/brochure" className="price-name-link">Brochure</a></h3>
                <p className="price-blurb">For small businesses who want the site working for them.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£795</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Everything in FastTrack, plus...</li>
                  <li className="price-li"><span className="tick-1">✓</span>8 pages</li>
                  <li className="price-li"><span className="tick-1">✓</span>Easy content management system (blog, team, services etc)</li>
                  <li className="price-li"><span className="tick-1">✓</span>Integrations (MailerLite and HubSpot)</li>
                </ul>
                <a href="/services/brochure" className="btn-card-primary svc-website">Choose Brochure</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/ecommerce" className="price-name-link">E-commerce</a></h3>
                <p className="price-blurb">Sell online with a shop that&#x27;s easy to run and easy to buy from.</p>
                <div className="price-row"><span className="price-cta">Get in touch</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Built on Shopify</li>
                  <li className="price-li"><span className="tick-1">✓</span>Built on Wix</li>
                  <li className="price-li"><span className="tick-1">✓</span>Secure checkout &amp; payments</li>
                  <li className="price-li"><span className="tick-1">✓</span>Set up to grow with your business, so it won&#x27;t need rebuilding later</li>
                </ul>
                <a href="/ecommerce" className="btn-outline-ink svc-website">Explore e-commerce</a>
              </div>
            </div>
          </div>
          <div className="tab-panel panel-digital">
            <p className="panel-strap">Bespoke tools and the plumbing behind them: software built around how you actually work, and the integrations to tie it all together. Every project is scoped and quoted for you, so get in touch and we&#x27;ll talk it through.</p>
            <div className="price-grid-2">
              <div className="price-card">
                <h3 className="price-name"><a href="/app-development" className="price-name-link">Web apps</a></h3>
                <p className="price-blurb">Bespoke software built around how your business actually works.</p>
                <div className="price-row"><span className="price-cta">Get in touch</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Custom dashboards &amp; reporting</li>
                  <li className="price-li"><span className="tick-1">✓</span>Custom CRMs &amp; internal tools</li>
                  <li className="price-li"><span className="tick-1">✓</span>Client portals &amp; booking systems</li>
                  <li className="price-li"><span className="tick-1">✓</span>Built around your workflow, not a template</li>
                </ul>
                <a href="/app-development" className="btn-outline-ink">Explore web apps</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/automation" className="price-name-link">Digital integrations</a></h3>
                <p className="price-blurb">Connect your tools and let the busywork run itself.</p>
                <div className="price-row"><span className="price-cta">Get in touch</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Workflow automations (Zapier &amp; more)</li>
                  <li className="price-li"><span className="tick-1">✓</span>AI implementation where it genuinely helps</li>
                  <li className="price-li"><span className="tick-1">✓</span>Connect HubSpot, MailerLite &amp; more</li>
                  <li className="price-li"><span className="tick-1">✓</span>APIs &amp; systems talking to each other</li>
                </ul>
                <a href="/automation" className="btn-outline-ink">Explore digital integrations</a>
              </div>
            </div>
          </div>
          <div className="tab-panel panel-ux">
            <p className="panel-strap">Understand what your visitors really do, and make it easier for them to say yes.</p>
            <div className="price-grid-2">
              <div className="price-card">
                <h3 className="price-name"><a href="/services/ux-snapshot" className="price-name-link">UX Snapshot</a></h3>
                <p className="price-blurb">A friendly second opinion on your current site.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£195</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Personalised report you can actually action</li>
                  <li className="price-li"><span className="tick-1">✓</span>Clear, prioritised fixes</li>
                  <li className="price-li"><span className="tick-1">✓</span>Honest advice, never a sales pitch</li>
                </ul>
                <a href="/services/ux-snapshot" className="btn-outline-ink svc-ux">Choose UX Snapshot</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/services/ux-deep-dive" className="price-name-link">UX Deep Dive</a></h3>
                <p className="price-blurb">When you need real answers about your users.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£600</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Competitor &amp; keyword analysis</li>
                  <li className="price-li"><span className="tick-1">✓</span>User research, journeys &amp; empathy maps</li>
                  <li className="price-li"><span className="tick-1">✓</span>User flows &amp; pain-point mapping</li>
                  <li className="price-li"><span className="tick-1">✓</span>Personalised report with next steps</li>
                  <li className="price-li"><span className="tick-1">✓</span>Advice only, no upsell</li>
                </ul>
                <a href="/services/ux-deep-dive" className="btn-outline-ink svc-ux">Choose UX Deep Dive</a>
              </div>
            </div>
          </div>
          <div className="tab-panel panel-seo">
            <p className="panel-strap">Get found by the people already looking for you, with honest fixes, not jargon.</p>
            <div className="price-grid-2">
              <div className="price-card">
                <h3 className="price-name"><a href="/services/seo-repair" className="price-name-link">SEO Repair</a></h3>
                <p className="price-blurb">Find out why it&#x27;s not ranking, then fix it.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£345</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>On &amp; off-page SEO repaired</li>
                  <li className="price-li"><span className="tick-1">✓</span>Semantic headings &amp; schema markup</li>
                  <li className="price-li"><span className="tick-1">✓</span>Meta titles &amp; descriptions tidied</li>
                  <li className="price-li"><span className="tick-1">✓</span>Report with clear next steps</li>
                  <li className="price-li"><span className="tick-1">✓</span>No selling, just fixes</li>
                </ul>
                <a href="/services/seo-repair" className="btn-outline-ink svc-seo">Choose SEO Repair</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/services/keyword-research" className="price-name-link">Keyword Research</a></h3>
                <p className="price-blurb">Target exactly the people you want to reach.</p>
                <div className="price-row"><span className="price-value">£195</span></div>
                <p className="price-note">Fixed price</p>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Keyword &amp; long-tail phrase list</li>
                  <li className="price-li"><span className="tick-1">✓</span>Competitor analysis</li>
                  <li className="price-li"><span className="tick-1">✓</span>Personalised, ready-to-use report</li>
                </ul>
                <a href="/services/keyword-research" className="btn-outline-ink svc-seo">Choose Keyword Research</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/services/search-console" className="price-name-link">Search Console Optimisation</a></h3>
                <p className="price-blurb">See how Google sees your website.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£145</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Setup &amp; verification</li>
                  <li className="price-li"><span className="tick-1">✓</span>Sitemap &amp; indexing checks</li>
                  <li className="price-li"><span className="tick-1">✓</span>Straightforward fixes</li>
                  <li className="price-li"><span className="tick-1">✓</span>Plain-English report</li>
                </ul>
                <a href="/services/search-console" className="btn-outline-ink svc-seo">Choose Search Console</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/services/google-business-profile" className="price-name-link">Google Business Profile</a></h3>
                <p className="price-blurb">Look your best on Google and Maps.</p>
                <div className="price-row"><span className="price-from">From</span><span className="price-value">£145</span></div>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Categories, services &amp; description</li>
                  <li className="price-li"><span className="tick-1">✓</span>Photos &amp; review link</li>
                  <li className="price-li"><span className="tick-1">✓</span>Profile check &amp; fixes</li>
                  <li className="price-li"><span className="tick-1">✓</span>Simple handover</li>
                </ul>
                <a href="/services/google-business-profile" className="btn-outline-ink svc-seo">Choose Google Business Profile</a>
              </div>
            </div>
          </div>
          <div className="tab-panel panel-maint">
            <p className="panel-strap">Need to keep your website active but don&#x27;t have time to do it yourself? I can do that for you!</p>
            <div className="price-grid-3">
              <div className="price-card">
                <h3 className="price-name"><a href="/services/watch" className="price-name-link">Watch</a></h3>
                <p className="price-blurb">No active work done on the site but access to JWD for priority work.</p>
                <div className="price-row"><span className="price-value">£25</span></div>
                <p className="price-note">paid monthly</p>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Uptime monitoring</li>
                  <li className="price-li"><span className="tick-1">✓</span>Peace of mind check-ins</li>
                  <li className="price-li"><span className="tick-1">✓</span>3 day response time</li>
                  <li className="price-li"><span className="tick-1">✓</span>Security monitoring and updates</li>
                </ul>
                <a href="/services/watch" className="btn-outline-ink svc-website">Choose Watch</a>
              </div>
              <div className="price-featured">
                <div className="price-tag">Most popular</div>
                <h3 className="price-name-g"><a href="/services/maintain" className="price-name-link">Maintain</a></h3>
                <p className="price-blurb">Small monthly updates (events and bookings, product updates etc).</p>
                <div className="price-row"><span className="price-value">£55</span></div>
                <p className="price-note">paid monthly</p>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Everything in WATCH, plus...</li>
                  <li className="price-li"><span className="tick-1">✓</span>1 hour of updates per month</li>
                  <li className="price-li"><span className="tick-1">✓</span>Monthly summary of work complete</li>
                </ul>
                <a href="/services/maintain" className="btn-card-primary svc-website">Choose Maintain</a>
              </div>
              <div className="price-card">
                <h3 className="price-name"><a href="/services/grow" className="price-name-link">Grow</a></h3>
                <p className="price-blurb">Continous and substantial website updates and monitoring.</p>
                <div className="price-row"><span className="price-value">£95</span></div>
                <p className="price-note">paid monthly</p>
                <ul role="list" className="price-list">
                  <li className="price-li"><span className="tick-1">✓</span>Everything in MAINTAIN, plus...</li>
                  <li className="price-li"><span className="tick-1">✓</span>3 hours of updates</li>
                  <li className="price-li"><span className="tick-1">✓</span>Priority response time</li>
                  <li className="price-li"><span className="tick-1">✓</span>Monthly performance report</li>
                  <li className="price-li"><span className="tick-1">✓</span>Quarterly strategy chat</li>
                </ul>
                <a href="/services/grow" className="btn-outline-ink svc-website">Choose Grow</a>
              </div>
            </div>
          </div>
        </div>
        <div className="svc-finder-cta">
          <p className="svc-finder-cta-text">Not sure which package fits? Answer five quick questions and I&#x27;ll point you to the right one.</p>
          <a href="/find-my-web-design-service" className="btn-primary svc-finder-cta-btn">Take the 1-minute quiz →</a>
        </div>
      </div>
    </section>
  );
}
