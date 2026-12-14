import type { Metadata } from "next";
import RedesignInteractions from "../components/RedesignInteractions";

export const metadata: Metadata = {
  title: "Testimonials | Puma Business Services",
  description:
    "Feedback and testimonials from people who have worked with Puma Business Services for accountancy, finance and business support.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="testimonials-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">Client testimonials</p>
            <h1>
              What it&#x27;s like <em>working with Puma.</em>
            </h1>
            <p className="lede">
              Good relationships matter. Here&#x27;s what people we&#x27;ve
              worked with have to say about their experience with Puma Business
              Services.
            </p>
          </div>
        </header>
        <section className="page-section testimonial-feature">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Client feedback</p>
              <h2>More confidence. Better understanding. Support for growth.</h2>
              <p>
                Supporting both a new and an existing business, from day-to-day
                bookkeeping questions and deadlines to financial advice and
                planning for growth.
              </p>
            </div>
            <figure className="testimonial-quote">
              <blockquote>
                <p>
                  Dan is just fantastic, and I’d highly recommend Puma Business Services for any new or existing businesses. For someone starting out with very little experience in running a business and bookkeeping, I couldn’t ask for better support, and definitely couldn’t have done it without Dan.
                </p>
                <p>
                  He’s been on hand for my day to day questions while getting set up, and finding my way around what running a business actually entails (one brand new one, and one existing) whilst making sure I’m not missing deadlines.
                </p>
                <p>
                  Dan has given us professional advice on our business finances and growth moving forward, and we feel much more informed on our businesses now as a whole. For both businesses, we feel a lot more confident and informed going into the new year. Having more awareness is helping us be more organised and proactive in our next steps growing the businesses, and we can’t thank Dan enough.
                </p>
              </blockquote>
              <figcaption>
                <strong>Ashleigh Jacqeline</strong>
                <span>Facebook recommendation · December 2026</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="page-section testimonial-feature">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Peak Precision Football</p>
              <h2>Clear advice. Reliable support. Easy to work with.</h2>
              <p>
                Peak Precision Football came to Puma for support with setting up
                their limited company and ongoing business matters.
              </p>
              <p>
                Their feedback captures the kind of relationship Puma aims to
                build with every client: approachable, practical and easy to
                understand.
              </p>
            </div>
            <figure className="testimonial-quote">
              <blockquote>
                <p>
                  We have had a great experience with Puma Business Services.
                  Dan is reliable, knowledgeable and always happy to help. He
                  helped us set up our limited company and explained everything
                  in a simple way that was easy to understand.
                </p>
                <p>
                  Any questions we had were answered clearly and nothing ever
                  felt too much trouble. The service has been amazing from start
                  to finish. We would highly recommend Puma Business Services to
                  anyone looking for business support. Dan is definitely the
                  best in Buxton and the surrounding areas.
                </p>
              </blockquote>
              <figcaption>
                <strong>Cav</strong>
                <span>Owner, Peak Precision Football</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="page-section testimonial-feature">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Advance Finance &amp; Leasing</p>
              <h2>
                Technical knowledge. Professional approach. Trusted
                relationships.
              </h2>
              <p>
                Dan has worked with Mark Evans of Advance Finance &amp; Leasing
                over a number of years on asset finance transactions, including
                technically complex arrangements involving imported assets from
                mainland Europe.
              </p>
              <p>
                Mark&#x27;s feedback provides an independent professional
                perspective on Dan&#x27;s knowledge, attention to detail and
                approach to working alongside other advisers and finance
                providers.
              </p>
            </div>
            <figure className="testimonial-quote">
              <blockquote>
                <p>
                  I have worked with Dan over the past 5 years, specifically on
                  a number of technically complex asset finance transactions
                  involving imported assets from mainland Europe.
                </p>
                <p>
                  I have found Dan in all my dealings to be excellent to work
                  with and very professional and proficient in all aspects of
                  his approach. He is very knowledgeable, with good attention to
                  detail, whilst also having a very friendly and approachable
                  manner.
                </p>
                <p>
                  I really enjoy working with Dan and I am happy to fully
                  endorse and recommend his services.
                </p>
              </blockquote>
              <figcaption>
                <strong>Mark Evans MBA</strong>
                <span>
                  Commercial Director, Advance Finance &amp; Leasing Ltd
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">The Puma Approach</p>
            <h2>The kind of service we aim to provide.</h2>
            <p>
              Every client is different, but the principles behind the service
              remain the same.
            </p>
            <ul
              className="principles editorial-principles testimonials-principles"
              role="list"
            >
              <li className="principle-card">
                <h3>Clear Communication</h3>
                <p>
                  Financial and tax matters explained in a way that makes sense,
                  without unnecessary jargon.
                </p>
              </li>
              <li className="principle-card">
                <h3>Practical Support</h3>
                <p>
                  Advice based on the real circumstances of the business, rather
                  than generic answers.
                </p>
              </li>
              <li className="principle-card">
                <h3>A Personal Relationship</h3>
                <p>
                  A direct point of contact who gets to know the business and
                  understands the context behind the numbers.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section burst-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Let&#x27;s Talk</p>
              <h2>Looking for a more personal approach to your accounts?</h2>
              <div className="page-content">
                <p>
                  Get in touch for an initial conversation about what you need
                  and whether Puma could be the right fit.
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
        <RedesignInteractions page="testimonials" />
      </div>
    </div>
  );
}
