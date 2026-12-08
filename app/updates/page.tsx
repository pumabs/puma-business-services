import type { Metadata } from "next";
import Image from "next/image";
import RedesignInteractions from "../components/RedesignInteractions";

export const metadata: Metadata = {
  title: "Latest from Puma | Puma Business Services",
  description:
    "Latest news, business updates, community involvement and sponsorship stories from Puma Business Services.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="updates-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">Latest updates</p>
            <h1>
              Latest from <em>Puma.</em>
            </h1>
            <p className="lede">
              Business updates, community involvement, sponsorship news and
              useful insights from Puma Business Services.
            </p>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Puma Updates</p>
            <h2>More than just accounting updates.</h2>
            <div className="page-content">
              <p>
                This is where we share what&#x27;s happening at Puma Business
                Services, from business developments and useful financial
                insights to local sponsorships and community involvement.
              </p>
              <p>
                We&#x27;ll also use this space to share some of the work going
                on behind the scenes and the things we think may be useful or
                interesting to the businesses we work with.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <div className="news-heading">
              <div>
                <p className="eyebrow">Latest</p>
                <h2>Latest updates.</h2>
              </div>
              <div className="news-controls" aria-label="Update navigation">
                <button
                  id="news-newer"
                  type="button"
                  aria-label="View newer updates"
                  aria-controls="news-track"
                  disabled={true}
                >
                  ‹
                </button>
                <button
                  id="news-older"
                  type="button"
                  aria-label="View older updates"
                  aria-controls="news-track"
                >
                  ›
                </button>
              </div>
            </div>
            <div
              className="news-grid"
              id="news-track"
              role="region"
              aria-label="Latest updates slider"
              tabIndex={0}
            >
              <article className="news-card">
                <div className="news-image">
                  <Image
                    src="/peak-precision-sponsorship.jpg"
                    width={640}
                    height={400}
                    sizes="(max-width: 760px) 90vw, 480px"
                    alt="Puma Business Services sponsoring Peak Precision Football"
                  />
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span>Sponsorship</span>
                    <time dateTime="2026-09-14">14 September 2026</time>
                  </div>
                  <h3>Supporting Peak Precision Football</h3>
                  <p>
                    Puma Business Services is proud to support Peak Precision
                    Football with the sponsorship of new training equipment.
                  </p>
                  <p>
                    It&#x27;s great to support a local business that we already
                    work closely with and to play a small part in helping them
                    continue to grow.
                  </p>
                  <a
                    className="text-link"
                    href="https://www.facebook.com/permalink.php?story_fbid=pfbid02zeRrxzQAJkPko3eo8z1rhkZsdfxUgdKc86DVwZU154j8KDfZcG4U5rQ1kkWS8HBql&amp;id=61578176484448&amp;locale=en_GB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Facebook
                  </a>
                </div>
              </article>
              <article className="news-card">
                <div className="news-image news-brand">
                  <div>
                    <span className="news-brand-mark">
                      <Image
                        src="/puma-icon.png"
                        width={256}
                        height={256}
                        sizes="94px"
                        alt=""
                      />
                    </span>
                    <p>Puma Business Services</p>
                    <strong>
                      Accountancy · Tax · Reporting · Business Support
                    </strong>
                  </div>
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span>Business</span>
                    <time dateTime="2026-09-01">1 September 2026</time>
                  </div>
                  <h3>Puma Business Services is now online!</h3>
                  <p>
                    We&#x27;re pleased to launch the new Puma Business Services
                    website, bringing together our accountancy, tax, management
                    reporting and practical business support services in one
                    place.
                  </p>
                  <p>
                    The new website also explains more about our approach to
                    working with businesses throughout the year, rather than
                    simply looking backwards once the year-end has passed.
                  </p>
                  <a
                    className="text-link"
                    href="https://www.linkedin.com/posts/puma-business-services-ltd_puma-business-services-accountancy-business-activity-7500470518781808642-lPOd?utm_source=share&amp;utm_medium=member_desktop&amp;rcm=ACoAABaP47cBB7z4AzqzhJpkp5U2NI2MQp1hMdY"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on LinkedIn
                  </a>
                </div>
              </article>
              <article className="news-card">
                <div className="news-image">
                  <Image
                    src="/school-community-support.jpg"
                    width={640}
                    height={400}
                    sizes="(max-width: 760px) 90vw, 480px"
                    alt="Puma Business Services supporting a local school fundraising event"
                  />
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span>Community</span>
                    <time dateTime="2026-06-25">25 June 2026</time>
                  </div>
                  <h3>Supporting one of our local schools</h3>
                  <p>
                    Puma Business Services was pleased to support a local school
                    fundraising event, alongside other local businesses who
                    kindly contributed prizes and donations.
                  </p>
                  <p>
                    It&#x27;s always great to be able to support organisations
                    in our local community.
                  </p>
                  <a
                    className="text-link"
                    href="https://www.facebook.com/permalink.php?story_fbid=pfbid07PBFkM8HmN6yNNKTLXL8tBxEJUoFLAuhab4QD62QKoXQU9VyYQZBoRpULAKcG91Al&amp;id=61578176484448&amp;locale=en_GB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Facebook
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">What You&#x27;ll Find Here</p>
            <h2>News, insights and life at Puma.</h2>
            <ul className="principles editorial-principles" role="list">
              <li className="principle-card">
                <h3>Business</h3>
                <p>
                  Updates from Puma and developments in the services we provide.
                </p>
              </li>
              <li className="principle-card">
                <h3>Insights</h3>
                <p>
                  Practical financial and accounting topics that may be useful
                  to business owners.
                </p>
              </li>
              <li className="principle-card">
                <h3>Community</h3>
                <p>
                  Local involvement and the businesses, organisations and people
                  we support.
                </p>
              </li>
              <li className="principle-card">
                <h3>Sponsorship</h3>
                <p>
                  Updates from Puma sponsorships and the difference that support
                  is helping to make.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Follow Puma</p>
            <h2>Keep up with Puma on social media.</h2>
            <div className="page-content">
              <p>
                Follow Puma Business Services on LinkedIn, Facebook and
                Instagram for the latest business, community and company
                updates.
              </p>
              <nav className="editorial-socials" aria-label="Social media">
                <a
                  href="https://www.facebook.com/profile.php?id=61578176484448&amp;locale=en_GB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
                <a
                  href="https://www.linkedin.com/company/puma-business-services-ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/_puma_bs/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </nav>
            </div>
          </div>
        </section>
        <section className="page-section burst-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Let&#x27;s Talk</p>
              <h2>Looking for more from your accountant?</h2>
              <div className="page-content">
                <p>
                  If you&#x27;d like to find out more about Puma and how we
                  could support your business, get in touch for a conversation.
                </p>
              </div>
            </div>
            <details className="contact-burst">
              <summary>
                <span className="burst-trigger">
                  <span className="burst-mark" aria-hidden="true"></span>
                  <span>Contact Puma</span>
                </span>
                <span className="burst-toggle" aria-hidden="true"></span>
              </summary>
              <ul role="list" aria-label="Contact options">
                <li>
                  <a href="mailto:daniel@puma-bs.co.uk">
                    <span className="channel-badge" aria-hidden="true">
                      @
                    </span>
                    <span>Email</span>
                  </a>
                </li>
                <li>
                  <a href="tel:07356015027">
                    <span className="channel-badge" aria-hidden="true">
                      ☎
                    </span>
                    <span>Phone</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/447356015027"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-badge" aria-hidden="true">
                      WA
                    </span>
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/profile.php?id=61578176484448&amp;locale=en_GB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-badge" aria-hidden="true">
                      f
                    </span>
                    <span>Facebook</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/puma-business-services-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-badge" aria-hidden="true">
                      in
                    </span>
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/_puma_bs/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="channel-badge" aria-hidden="true">
                      IG
                    </span>
                    <span>Instagram</span>
                  </a>
                </li>
              </ul>
            </details>
          </div>
        </section>
        <RedesignInteractions page="updates" />
      </div>
    </div>
  );
}
