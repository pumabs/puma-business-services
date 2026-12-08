import type { Metadata } from "next";
import RedesignInteractions from "../components/RedesignInteractions";

export const metadata: Metadata = {
  title: "Services | Puma Business Services",
  description:
    "Accountancy, tax, bookkeeping, VAT, CIS, payroll, management reporting, Virtual Finance Department and practical business support from Puma Business Services.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="services-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">Our services</p>
            <h1>
              From accountancy essentials to your{" "}
              <em>Virtual Finance Department.</em>
            </h1>
            <p className="lede">
              From bookkeeping, accounts, tax and payroll through to management
              reporting, forecasting and wider financial support, Puma can
              provide as much or as little involvement as your business needs.
            </p>
            <div className="actions">
              <a className="button" href="#core-services">
                Explore Our Services
              </a>
              <a className="button ghost" href="#virtual-finance">
                Virtual Finance Department
              </a>
            </div>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">How we help</p>
              <h2>The essentials, the detail and the bigger picture.</h2>
            </div>
            <div className="page-content">
              <p>
                Every business needs the fundamentals handled properly: accurate
                records, tax compliance, payroll, VAT and year-end accounts.
              </p>
              <p>
                But the support does not have to stop there. As a business
                develops, owners may want better reporting, clearer forecasts,
                more useful performance information or someone to help work
                through the financial impact of important decisions.
              </p>
              <p>
                Puma is designed to support both sides of that picture. You may
                need help with one specific area, a combination of services, or
                a much more involved financial partnership throughout the year.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section" id="core-services">
          <div className="wrap">
            <p className="eyebrow">Core services</p>
            <h2>Support where you need it.</h2>
            <p>
              Services can be provided individually or brought together as part
              of a wider ongoing relationship.
            </p>
            <div className="service-detail-grid">
              <details className="service-detail" id="service-1">
                <summary>
                  <span className="service-name">Accounts &amp; Tax</span>
                  <span className="service-description">
                    Reliable year-end compliance and ongoing tax support for
                    limited companies, sole traders, directors and individuals.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>Limited company accounts</li>
                    <li>Sole trader accounts</li>
                    <li>Corporation tax returns</li>
                    <li>Self-Assessment tax returns</li>
                    <li>Director tax planning</li>
                    <li>Dividend and remuneration planning</li>
                    <li>Companies House filings</li>
                    <li>Confirmation statements</li>
                    <li>HMRC correspondence</li>
                    <li>Tax payment planning</li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
              <details className="service-detail" id="service-2">
                <summary>
                  <span className="service-name">
                    Bookkeeping &amp; Cloud Accounting
                  </span>
                  <span className="service-description">
                    Accurate, up-to-date records with practical support across
                    the systems your business uses day to day.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>Bookkeeping</li>
                    <li>Bank reconciliations</li>
                    <li>Sales ledger support</li>
                    <li>Purchase ledger support</li>
                    <li>Receipt and invoice processing</li>
                    <li>Cloud accounting setup</li>
                    <li>Xero support</li>
                    <li>Sage Accounting support</li>
                    <li>Sage 50 support</li>
                    <li>FreeAgent support</li>
                    <li>Software clean-up and correction work</li>
                    <li>Process improvements and reporting automation</li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
              <details className="service-detail" id="service-3">
                <summary>
                  <span className="service-name">VAT &amp; CIS</span>
                  <span className="service-description">
                    Support with registrations, submissions and the practical
                    compliance issues that sit behind VAT and CIS.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>VAT registration</li>
                    <li>VAT returns</li>
                    <li>Making Tax Digital support</li>
                    <li>VAT treatment queries</li>
                    <li>Domestic reverse charge support</li>
                    <li>CIS registrations</li>
                    <li>CIS monthly returns</li>
                    <li>Subcontractor verification support</li>
                    <li>CIS correction work</li>
                    <li>CIS suffered and reclaim support</li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
              <details className="service-detail" id="service-4">
                <summary>
                  <span className="service-name">Payroll &amp; Pensions</span>
                  <span className="service-description">
                    Day-to-day payroll and workplace pension support for
                    businesses employing staff or paying directors through PAYE.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>Payroll setup</li>
                    <li>Weekly and monthly payroll processing</li>
                    <li>RTI submissions</li>
                    <li>FPS and EPS submissions</li>
                    <li>Starters and leavers</li>
                    <li>P45s and P60s</li>
                    <li>Director payroll</li>
                    <li>Workplace pension support</li>
                    <li>Auto-enrolment administration</li>
                    <li>NEST support</li>
                    <li>Payroll corrections and clean-up work</li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
              <details className="service-detail" id="service-5">
                <summary>
                  <span className="service-name">
                    Management Reporting &amp; Business Insight
                  </span>
                  <span className="service-description">
                    More detailed reporting for businesses that want to
                    understand performance rather than only review the year once
                    it has finished.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>Monthly management accounts</li>
                    <li>Management reporting packs</li>
                    <li>Board and director reporting</li>
                    <li>Power BI dashboards</li>
                    <li>Budgeting</li>
                    <li>Forecasting</li>
                    <li>Cash flow forecasting</li>
                    <li>KPI reporting</li>
                    <li>Variance analysis</li>
                    <li>Sales analysis</li>
                    <li>Gross margin analysis</li>
                    <li>Cost control reviews</li>
                    <li>Pricing analysis</li>
                    <li>Balance sheet analysis</li>
                    <li>Working capital analysis</li>
                    <li>Stock, WIP and raw material reporting</li>
                    <li>Trend and period comparison reporting</li>
                    <li>Financial commentary and performance explanations</li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
              <details className="service-detail" id="service-6">
                <summary>
                  <span className="service-name">
                    Business Advisory &amp; Support
                  </span>
                  <span className="service-description">
                    Practical support when a business is starting, changing,
                    investing, funding growth or simply trying to make a better
                    financial decision.
                  </span>
                </summary>
                <div className="service-detail-body">
                  <ul>
                    <li>Business start-up support</li>
                    <li>Company formation</li>
                    <li>Director advice</li>
                    <li>Profit reviews</li>
                    <li>Cash flow planning</li>
                    <li>Business performance reviews</li>
                    <li>Finance process reviews</li>
                    <li>Financial controls</li>
                    <li>Systems improvement</li>
                    <li>Support with asset purchases</li>
                    <li>Support with finance decisions</li>
                    <li>Pricing and profitability reviews</li>
                    <li>Invoice discounting and finance facility support</li>
                    <li>Property and business finance discussions</li>
                    <li>
                      Support with business structure and remuneration decisions
                    </li>
                    <li>HMRC enquiry and investigation support</li>
                    <li>
                      Support for in-house finance teams and business owners
                    </li>
                  </ul>
                  <a className="text-link" href="/contact">
                    Discuss this service
                  </a>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="page-section service-finance" id="virtual-finance">
          <div className="wrap">
            <p className="eyebrow">Virtual Finance Department</p>
            <h2>
              Financial insight and support within your business, without
              building a finance department in-house.
            </h2>
            <p>
              For businesses that need more than traditional accountancy
              support, Puma can act as an outsourced Virtual Finance Department
              - working alongside you throughout the year and becoming an
              extension of your business.
            </p>
            <p>
              Rather than simply looking backwards once the financial year has
              ended, the focus is on giving you useful financial information
              while there is still time to act on it - helping you understand
              performance, plan ahead and make better-informed decisions.
            </p>
            <p>
              The level of involvement can be tailored to the business. For some
              clients that may mean regular management reporting and
              forecasting. For others it can extend into cash flow, finance,
              systems, tax planning and ongoing support around the financial
              decisions that arise throughout the year.
            </p>
            <ul className="principles" role="list">
              <li className="principle-card">
                <h3>Understand</h3>
                <p>
                  Clear reporting around revenue, costs, margins, profit, cash
                  and the figures that matter to your business.
                </p>
              </li>
              <li className="principle-card">
                <h3>Plan</h3>
                <p>
                  Forecasting, budgeting, tax planning and financial information
                  to help you look ahead.
                </p>
              </li>
              <li className="principle-card">
                <h3>Decide</h3>
                <p>
                  Financial input when considering investment, funding, pricing,
                  costs or other business decisions.
                </p>
              </li>
              <li className="principle-card">
                <h3>Develop</h3>
                <p>
                  Ongoing support that can grow alongside the business as its
                  financial needs become more complex.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section service-approach">
          <div className="wrap">
            <p className="eyebrow">The approach</p>
            <h2>Support built around the business.</h2>
            <p>
              There is no need to force every client into the same package. The
              right level of involvement depends on the size, complexity and
              needs of the business.
            </p>
            <ul className="principles" role="list">
              <li className="principle-card">
                <h3>Start with what you need</h3>
                <p>
                  Some clients need a specific service. Others want Puma
                  involved across much more of the finance function. The
                  starting point is understanding what would actually be useful.
                </p>
              </li>
              <li className="principle-card">
                <h3>Keep the fundamentals right</h3>
                <p>
                  Good reporting and advice only work when the underlying
                  records are accurate, so bookkeeping, reconciliations and
                  compliance remain an important part of the service.
                </p>
              </li>
              <li className="principle-card">
                <h3>Develop as the business grows</h3>
                <p>
                  The relationship can develop over time, adding reporting,
                  forecasting, analysis and wider financial support when the
                  business needs it.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Flexible support</p>
              <h2>Need help with something that is not listed?</h2>
              <p>
                Business finance rarely fits neatly into a checklist. If a
                financial, accounting or reporting issue comes up that is not
                listed above, get in touch and we can discuss whether Puma is
                able to help.
              </p>
            </div>
            <div className="article-card service-examples">
              <h3>Typical one-off support</h3>
              <ul>
                <li>Accounting software migrations and clean-up work</li>
                <li>Historic bookkeeping and reconciliation corrections</li>
                <li>HMRC correspondence and compliance issues</li>
                <li>Finance facility and funding discussions</li>
                <li>Asset purchase and finance considerations</li>
                <li>Business performance reviews</li>
                <li>Reporting system improvements</li>
                <li>Support with unusual accounting or tax queries</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="page-section burst-section">
          <div className="wrap approach-layout">
            <div>
              <p className="eyebrow">Let’s talk</p>
              <h2>Not sure what level of support you need?</h2>
              <p>
                Get in touch and we can talk through what you are looking for,
                where the current pressure points are and which areas Puma may
                be able to support.
              </p>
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
        <RedesignInteractions page="services" />
      </div>
    </div>
  );
}
