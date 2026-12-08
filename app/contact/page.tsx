import type { Metadata } from "next";
import RedesignInteractions from "../components/RedesignInteractions";

export const metadata: Metadata = {
  title: "Contact | Puma Business Services",
  description:
    "Get in touch with Puma Business Services to discuss accountancy, tax, bookkeeping, payroll, management reporting or wider business support.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="contact-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h1>
                Start with a <em>straightforward conversation.</em>
              </h1>
              <p className="lede">
                Whether you need help with the day-to-day essentials or want
                better visibility over your business finances, get in touch and
                we can talk through what you need.
              </p>
            </div>
            <div id="contact-methods">
              <details className="contact-burst" open={true}>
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
              <p className="direct-contact">
                <a href="mailto:daniel@puma-bs.co.uk">daniel@puma-bs.co.uk</a>
                <a href="tel:07356015027">07356 015027</a>
              </p>
            </div>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Contact Puma</p>
            <h2>Tell us what you need help with.</h2>
            <div className="page-content">
              <p>
                You do not need to know exactly which service you need before
                getting in touch. A brief outline of your circumstances is
                enough to start the conversation.
              </p>
              <p>
                From there, we can discuss what is involved, what information
                may be needed and whether Puma is the right fit.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section contact-email">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Email</p>
              <h2>daniel@puma-bs.co.uk</h2>
            </div>
            <div>
              <div className="page-content">
                <p>
                  Send a brief outline of what you would like to discuss and any
                  relevant deadlines or background information.
                </p>
              </div>
              <a
                className="button dark editorial-contact"
                href="mailto:daniel@puma-bs.co.uk"
              >
                Open email
              </a>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">What Can We Discuss?</p>
            <h2>A wide range of financial and business matters.</h2>
            <p>
              These are some of the areas clients commonly get in touch about.
            </p>
            <ul className="principles editorial-principles" role="list">
              <li className="principle-card">
                <h3>Accountancy &amp; Tax</h3>
                <p>
                  Year-end accounts, corporation tax, Self Assessment, director
                  tax matters and HMRC correspondence.
                </p>
              </li>
              <li className="principle-card">
                <h3>Bookkeeping &amp; Compliance</h3>
                <p>
                  Bookkeeping, VAT, CIS, payroll, pensions and accounting
                  software support.
                </p>
              </li>
              <li className="principle-card">
                <h3>Management Reporting</h3>
                <p>
                  Management accounts, dashboards, forecasting, KPIs and
                  financial analysis.
                </p>
              </li>
              <li className="principle-card">
                <h3>Business Support</h3>
                <p>
                  Practical financial support when starting, growing,
                  restructuring or making a significant business decision.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Helpful Information</p>
            <h2>A little context helps us understand where to start.</h2>
            <p>
              There is no need to prepare anything formal before getting in
              touch, but including a few basic details can make the first
              conversation more useful.
            </p>
            <ul className="principles editorial-principles" role="list">
              <li className="principle-card">
                <h3>Your circumstances</h3>
                <p>
                  For example, whether you are an individual, sole trader,
                  limited company or part of a wider group.
                </p>
              </li>
              <li className="principle-card">
                <h3>What you need help with</h3>
                <p>
                  A short summary of the issue, service or financial decision
                  you would like to discuss.
                </p>
              </li>
              <li className="principle-card">
                <h3>Any important deadlines</h3>
                <p>
                  If there is a filing date, HMRC deadline or other
                  time-sensitive issue, mention it in your first message.
                </p>
              </li>
              <li className="principle-card">
                <h3>Your current setup</h3>
                <p>
                  If relevant, let us know which accounting software you use and
                  whether another accountant or bookkeeper is currently
                  involved.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Ready When You Are</p>
            <h2>Get in touch and tell us what&#x27;s going on.</h2>
            <div className="page-content">
              <p>
                If Puma can help, we&#x27;ll explain what the next steps could
                look like. If it is not something we are best placed to deal
                with, we&#x27;ll be clear about that too.
              </p>
              <a
                className="button dark editorial-contact"
                href="#contact-methods"
              >
                Choose a contact method
              </a>
            </div>
          </div>
        </section>
        <RedesignInteractions page="contact" />
      </div>
    </div>
  );
}
