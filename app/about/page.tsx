import type { Metadata } from "next";
import Image from "next/image";
import RedesignInteractions from "../components/RedesignInteractions";

export const metadata: Metadata = {
  title: "About | Puma Business Services",
  description:
    "Learn more about Puma Business Services, founder Daniel Riley MAAT and our approach to accountancy, financial reporting and practical business support.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="about-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">About Puma</p>
            <h1>
              Accountancy built around <em>the business behind the numbers.</em>
            </h1>
            <p className="lede">
              Puma Business Services combines the essential accountancy work
              businesses need with practical support, clear communication and a
              greater focus on understanding the numbers.
            </p>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Our Approach</p>
              <h2>More than producing accounts and filing returns.</h2>
              <div className="page-content">
                <p>
                  Puma Business Services was built around a straightforward
                  idea: accountancy should be useful to the person running the
                  business, not simply something completed because it has to be.
                </p>
                <p>
                  Compliance remains an important part of that. Accounts need to
                  be accurate, returns need to be submitted and deadlines need
                  to be managed properly.
                </p>
                <p>
                  But there is often much more value in the information behind
                  those accounts. Understanding profitability, cash flow, costs,
                  margins and financial trends can help business owners make
                  better-informed decisions throughout the year.
                </p>
                <p>
                  That is where Puma aims to be different: combining reliable
                  accountancy with practical financial support that can develop
                  alongside the business.
                </p>
              </div>
            </div>
            <figure className="approach-figure">
              <figcaption>From accounts to decisions</figcaption>
              <ol className="approach-steps" role="list">
                <li>
                  <strong>Get the essentials right</strong>
                  <span>Accurate accounts, returns and deadlines</span>
                </li>
                <li>
                  <strong>Understand how things are going</strong>
                  <span>Profitability, cash flow and costs</span>
                </li>
                <li>
                  <strong>Decide what to do next</strong>
                  <span>Use the numbers to plan throughout the year</span>
                </li>
              </ol>
            </figure>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">What Matters</p>
            <h2>A straightforward way of working.</h2>
            <p>The service is built around a few simple principles.</p>
            <ul className="principles" role="list">
              <li className="principle-card">
                <h3>Clear</h3>
                <p>
                  Accountancy and financial matters explained in straightforward
                  language, so you understand what the numbers actually mean.
                </p>
              </li>
              <li className="principle-card">
                <h3>Personal</h3>
                <p>
                  A direct relationship with someone who gets to know you, your
                  business and the circumstances behind the figures.
                </p>
              </li>
              <li className="principle-card">
                <h3>Practical</h3>
                <p>
                  Advice that considers how your business actually operates,
                  rather than simply providing a textbook answer.
                </p>
              </li>
              <li className="principle-card">
                <h3>Forward-Looking</h3>
                <p>
                  Support that looks beyond the next filing deadline and helps
                  you think about performance, planning and what comes next.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section founder-section">
          <div className="wrap founder-layout">
            <div className="founder-aside">
              <figure className="founder-portrait">
                <Image
                  src="/daniel-riley.jpg"
                  width={640}
                  height={800}
                  sizes="(max-width: 760px) 90vw, 480px"
                  alt="Daniel Riley, founder of Puma Business Services"
                />
                <figcaption>
                  <strong>Daniel Riley MAAT</strong>
                  <span>Founder, Puma Business Services</span>
                </figcaption>
              </figure>
              <blockquote className="founder-quote">
                <p>
                  “Because filing the accounts should be part of the
                  relationship - not the relationship itself.”
                </p>
                <footer>Daniel Riley</footer>
              </blockquote>
            </div>
            <div>
              <p className="eyebrow">Meet Dan</p>
              <h2>
                Accountancy should be about more than looking backwards once a
                year.
              </h2>
              <div className="page-content founder-story">
                <div className="founder-intro">
                  <p>
                    I&#x27;m Daniel Riley, an MAAT-qualified accountant with
                    over ten years of experience working in accounting and
                    finance.
                  </p>
                  <p>
                    During that time, I&#x27;ve worked with businesses at very
                    different stages - from sole traders with low levels of
                    turnover through to established limited companies turning
                    over several million pounds.
                  </p>
                </div>
                <div className="founder-chapter">
                  <h3>Why I started Puma</h3>
                  <p>
                    One thing I&#x27;ve heard far too often from business owners
                    is that they only really hear from their accountant once a
                    year. The financial year ends, the accounts are prepared
                    months later, they&#x27;re told what tax they need to pay,
                    and that&#x27;s often the extent of the relationship.
                  </p>
                  <p>I wanted Puma to offer something different.</p>
                </div>
                <details className="founder-chapter">
                  <summary>How I work with clients</summary>
                  <p>
                    I believe the real value comes from understanding
                    what&#x27;s happening in a business throughout the year,
                    while there&#x27;s still an opportunity to do something with
                    that information.
                  </p>
                  <p>
                    That could mean understanding why profits or margins have
                    changed, planning ahead for tax, improving cash flow,
                    considering finance for the next investment, reviewing
                    costs, or simply having someone to talk through a business
                    decision with.
                  </p>
                  <p>
                    My aim is to partner with clients and understand their
                    businesses properly, rather than simply process their
                    accounts. The better I understand where a business is, where
                    its owners want it to go, and the challenges they&#x27;re
                    facing, the more useful the support I can provide.
                  </p>
                </details>
                <div className="founder-origin">
                  <h3>Why Puma?</h3>
                  <p>
                    That&#x27;s also why I named the business Puma Business
                    Services, rather than Puma Accountants. Accountancy and tax
                    are at the heart of what we do, but running a business
                    involves much more than filing accounts. I wanted the name
                    to reflect the wider financial and practical support Puma
                    can provide as a business develops.
                  </p>
                  <p>
                    And Puma itself has a personal meaning. I grew up in Buxton
                    and played football for Buxton Pumas FC from the age of six
                    until sixteen. When it came to naming my own business years
                    later, Puma was a nod back to something that had been a big
                    part of my childhood and my connection to the local area.
                  </p>
                </div>
                <div className="founder-close">
                  <p>
                    Ultimately, I want Puma to be the kind of accountant I
                    believe businesses are looking for - someone they can speak
                    to throughout the year, who understands their business and
                    genuinely wants to help them move it forward.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">What We Support</p>
              <h2>From the essentials to deeper financial insight.</h2>
              <div className="page-content">
                <p>
                  Support can range from individual compliance services through
                  to a much broader role across the financial side of a
                  business.
                </p>
                <p>
                  The level of involvement depends on what is useful for the
                  client and can change as the business develops.
                </p>
              </div>
              <a className="button dark about-services-button" href="/services">
                Explore Our Services
              </a>
            </div>
            <ul
              className="about-service-links"
              role="list"
              aria-label="Services"
            >
              <li>
                <a href="/services#service-1">Accounts &amp; Tax</a>
              </li>
              <li>
                <a href="/services#service-2">
                  Bookkeeping &amp; Cloud Accounting
                </a>
              </li>
              <li>
                <a href="/services#service-3">VAT &amp; CIS</a>
              </li>
              <li>
                <a href="/services#service-4">Payroll &amp; Pensions</a>
              </li>
              <li>
                <a href="/services#service-5">
                  Management Reporting &amp; Business Insight
                </a>
              </li>
              <li>
                <a href="/services#service-6">
                  Business Advisory &amp; Support
                </a>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <p className="eyebrow">Who We Work With</p>
            <h2>Support that can grow with you.</h2>
            <p>
              Puma works with individuals, sole traders, limited companies,
              directors and growing businesses across a range of industries.
              Whether you need help with one area or wider financial support,
              the starting point is understanding what your circumstances
              actually require.
            </p>
            <ul className="principles audiences" role="list">
              <li className="principle-card">
                <h3>Individuals</h3>
                <p>
                  Tax and financial matters that need clear, practical support.
                </p>
              </li>
              <li className="principle-card">
                <h3>Sole Traders</h3>
                <p>
                  Accounts, tax, bookkeeping and support as the business
                  develops.
                </p>
              </li>
              <li className="principle-card">
                <h3>Limited Companies</h3>
                <p>Compliance, payroll, VAT, reporting and director support.</p>
              </li>
              <li className="principle-card">
                <h3>Growing Businesses</h3>
                <p>
                  Deeper reporting, forecasting, analysis and wider financial
                  support.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section about-contact">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Get in Touch</p>
              <h2>
                Looking for an accountant who understands the bigger picture?
              </h2>
              <div className="page-content">
                <p>
                  Tell us a little about you or your business and what you are
                  looking for. We can then discuss where Puma may be able to
                  help.
                </p>
              </div>
            </div>
            <details className="contact-options">
              <summary>Contact Puma</summary>
              <ul role="list" aria-label="Contact options">
                <li>
                  <a href="mailto:daniel@puma-bs.co.uk">Email</a>
                </li>
                <li>
                  <a href="tel:07356015027">Phone</a>
                </li>
                <li>
                  <a
                    href="https://wa.me/447356015027"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/profile.php?id=61578176484448&amp;locale=en_GB"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/puma-business-services-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/_puma_bs/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </details>
          </div>
        </section>
        <RedesignInteractions page="about" />
      </div>
    </div>
  );
}
