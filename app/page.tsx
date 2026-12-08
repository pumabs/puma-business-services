import type { Metadata } from "next";
import type { CSSProperties } from "react";
import RedesignInteractions from "./components/RedesignInteractions";

export const metadata: Metadata = {
  title: "Puma Business Services | Accountancy & Business Support",
  description:
    "Accountancy, tax, bookkeeping, payroll, management reporting and practical business support for businesses and individuals in Buxton and beyond.",
};

const showEmailNotice = true;

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="homepage" tabIndex={-1}>
        {showEmailNotice && (
          <section
            className="bg-brand-lilac border-b border-brand-purple-soft"
            aria-label="Temporary email issues"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-brand-purple-dark">
                <p className="font-bold text-sm sm:text-base">
                  Temporary Email Issues
                </p>
                <p className="text-sm mt-1">
                  We are currently experiencing issues with our email system.
                  Please contact us via WhatsApp on 07356 015027 in the
                  meantime. We apologise for any inconvenience.
                </p>
              </div>

              <a
                href="https://wa.me/447356015027"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center bg-brand-purple text-white hover:bg-brand-purple-dark transition-colors px-5 py-3 rounded-full font-semibold text-sm"
              >
                Message us on WhatsApp
              </a>
            </div>
          </section>
        )}

        <section className="hero" id="home">
          <div className="wrap">
            <div>
              <p className="eyebrow">
                Accountancy · Reporting · Business Support
              </p>
              <h1>
                More than just
                <br />
                <em>
                  your accountant<span>.</span>
                </em>
              </h1>
              <p className="lede">
                Puma Business Services combines reliable accountancy and
                compliance with practical business support and financial
                insight, helping you understand your numbers and make
                better-informed decisions.
              </p>
              <div className="actions">
                <a className="button" href="/contact">
                  Get in Touch
                </a>
                <a className="button ghost" href="#services">
                  Explore Our Services
                </a>
              </div>
            </div>
            <figure className="hero-art">
              <div className="scene" id="scene">
                <div className="dash" id="dash">
                  <div className="dash-header">Business performance</div>
                  <div className="metric">
                    <div>
                      Revenue<strong>£428k</strong>
                    </div>
                    <div>
                      Gross margin<strong>34%</strong>
                    </div>
                  </div>
                  <div className="bars" aria-hidden="true">
                    <i style={{ "--bar": "34%" } as CSSProperties}></i>
                    <i style={{ "--bar": "47%" } as CSSProperties}></i>
                    <i style={{ "--bar": "42%" } as CSSProperties}></i>
                    <i style={{ "--bar": "62%" } as CSSProperties}></i>
                    <i style={{ "--bar": "72%" } as CSSProperties}></i>
                    <i style={{ "--bar": "91%" } as CSSProperties}></i>
                  </div>
                  <div className="months" aria-hidden="true">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                  </div>
                  <div className="forecast">
                    Forecast<strong>On track</strong>
                  </div>
                </div>
              </div>
              <figcaption>Illustrative management report</figcaption>
            </figure>
          </div>
        </section>
        <section className="intro section" id="about">
          <div className="wrap split">
            <div>
              <p className="eyebrow">A different approach</p>
              <h2>Your accounts should do more than keep you compliant.</h2>
            </div>
            <div>
              <p className="lede">
                Keeping on top of tax, accounts and deadlines matters, but
                understanding the numbers behind your business matters too. Puma
                combines the essential accountancy work with practical, ongoing
                support to give you a clearer picture of where your business
                stands and where it could go next.
              </p>
              <a className="text-link" href="/about">
                Find out more about Puma
              </a>
            </div>
          </div>
        </section>
        <section className="section" id="services">
          <div className="wrap">
            <div className="service-head">
              <div>
                <p className="eyebrow">What we do</p>
                <h2>
                  Support for the numbers
                  <br />
                  behind your business.
                </h2>
              </div>
              <p>
                From keeping the books up to date and meeting statutory
                obligations to understanding performance and planning ahead,
                support can be tailored around what your business actually
                needs.
              </p>
            </div>
            <div className="services">
              <article className="service">
                <h3>Accounts &amp; Tax</h3>
                <p>
                  Year-end accounts, corporation tax, self-assessment and
                  ongoing tax support for limited companies, sole traders and
                  individuals.
                </p>
                <a
                  href="/services#service-1"
                  aria-label="Find out more about Accounts &amp; Tax"
                >
                  Find out more
                </a>
              </article>
              <article className="service">
                <h3>Bookkeeping &amp; Cloud Accounting</h3>
                <p>
                  Accurate, up-to-date bookkeeping with practical support across
                  Xero, Sage and FreeAgent.
                </p>
                <a
                  href="/services#service-2"
                  aria-label="Find out more about Bookkeeping &amp; Cloud Accounting"
                >
                  Find out more
                </a>
              </article>
              <article className="service">
                <h3>VAT &amp; CIS</h3>
                <p>
                  VAT returns, registrations, Making Tax Digital and CIS support
                  to help keep your business compliant.
                </p>
                <a
                  href="/services#service-3"
                  aria-label="Find out more about VAT &amp; CIS"
                >
                  Find out more
                </a>
              </article>
              <article className="service">
                <h3>Payroll &amp; Pensions</h3>
                <p>
                  Payroll processing, RTI submissions, starters and leavers,
                  workplace pensions and auto-enrolment support.
                </p>
                <a
                  href="/services#service-4"
                  aria-label="Find out more about Payroll &amp; Pensions"
                >
                  Find out more
                </a>
              </article>
              <article className="service">
                <h3>Management Reporting &amp; Insight</h3>
                <p>
                  Management accounts, dashboards, KPIs, forecasting and
                  financial analysis that help you understand what is happening
                  in your business.
                </p>
                <a
                  href="/services#service-5"
                  aria-label="Find out more about Management Reporting &amp; Insight"
                >
                  Find out more
                </a>
              </article>
              <article className="service">
                <h3>Business Advisory &amp; Support</h3>
                <p>
                  Practical financial guidance for business owners, from
                  starting out and improving processes to planning for what
                  comes next.
                </p>
                <a
                  href="/services#service-6"
                  aria-label="Find out more about Business Advisory &amp; Support"
                >
                  Find out more
                </a>
              </article>
            </div>
          </div>
        </section>
        <section className="reporting section" id="reporting">
          <div className="wrap split">
            <div>
              <p className="eyebrow">
                Management Reporting &amp; Business Insight
              </p>
              <h2>
                Know what your numbers <em>are telling you.</em>
              </h2>
              <p className="lede">
                Annual accounts tell you what happened. Good management
                information helps you understand what is happening now. Through
                tailored reporting, dashboards, forecasting and financial
                analysis, Puma can turn accounting data into useful information
                that helps you spot trends, understand performance and plan with
                greater confidence.
              </p>
              <div className="report-list">
                <div>
                  <h3>Management Accounts</h3>
                  <p>
                    Regular reporting that gives you a clearer view of business
                    performance.
                  </p>
                </div>
                <div>
                  <h3>Forecasting</h3>
                  <p>
                    Use current information to look ahead and understand where
                    the business may be heading.
                  </p>
                </div>
                <div>
                  <h3>KPIs &amp; Dashboards</h3>
                  <p>
                    Focus on the numbers that matter with clear, visual
                    performance reporting.
                  </p>
                </div>
                <div>
                  <h3>Financial Analysis</h3>
                  <p>
                    Dig deeper into movements, trends and the story behind the
                    headline figures.
                  </p>
                </div>
              </div>
              <a className="text-link" href="/services#service-5">
                Discover management reporting
              </a>
            </div>
            <figure className="report-art">
              <div className="stack" id="stack" aria-hidden="true">
                <div
                  className="layer"
                  style={{ "--step": "-1.5" } as CSSProperties}
                >
                  <strong>Management Accounts</strong>
                  <span className="glyph">▤</span>
                </div>
                <div
                  className="layer"
                  style={{ "--step": "-0.5" } as CSSProperties}
                >
                  <strong>Forecasting</strong>
                  <span className="glyph">⌁</span>
                </div>
                <div
                  className="layer"
                  style={{ "--step": "0.5" } as CSSProperties}
                >
                  <strong>KPIs &amp; Dashboards</strong>
                  <span className="glyph">▥</span>
                </div>
                <div
                  className="layer"
                  style={{ "--step": "1.5" } as CSSProperties}
                >
                  <strong>Financial Analysis</strong>
                  <span className="glyph">◫</span>
                </div>
              </div>
              <figcaption id="stack-caption">
                The four layers of management reporting
              </figcaption>
              <div className="stack-controls">
                <button
                  className="button ghost"
                  id="stack-toggle"
                  type="button"
                  aria-describedby="stack-caption"
                  hidden={true}
                >
                  Separate layers
                </button>
              </div>
            </figure>
          </div>
        </section>
        <section className="compare-section section" id="comparison">
          <div className="wrap">
            <p className="eyebrow">Before &amp; after</p>
            <h2>
              From raw data <em>to a clearer view.</em>
            </h2>
            <p className="lede">
              Compare the same sample figures in a spreadsheet and a management
              dashboard.
            </p>
            <div className="compare-labels" aria-hidden="true">
              <span>Before · Spreadsheet</span>
              <span>After · Dashboard</span>
            </div>
            <div className="compare" id="compare">
              <div className="pane before">
                <h3>sales_export.csv</h3>
                <table className="spreadsheet">
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Sales (£)</th>
                      <th>Costs (£)</th>
                      <th>Margin (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>04</td>
                      <td>110000</td>
                      <td>79200</td>
                      <td>28</td>
                    </tr>
                    <tr>
                      <td>05</td>
                      <td>140000</td>
                      <td>96600</td>
                      <td>31</td>
                    </tr>
                    <tr>
                      <td>06</td>
                      <td>178000</td>
                      <td>117480</td>
                      <td>34</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="pane after">
                <h3>Revenue and margin on the rise</h3>
                <div className="dashboard-metrics">
                  <div>
                    <span>Apr–Jun revenue</span>
                    <strong>£428k</strong>
                  </div>
                  <div>
                    <span>June revenue</span>
                    <strong>£178k</strong>
                    <small>Up 62% since April</small>
                  </div>
                  <div>
                    <span>June gross margin</span>
                    <strong>34%</strong>
                    <small>Up 6 points since April</small>
                  </div>
                </div>
                <div className="dashboard-visuals">
                  <div
                    className="dashboard-chart"
                    role="img"
                    aria-label="Monthly revenue rose from £110k in April to £140k in May and £178k in June."
                  >
                    <h4>Monthly revenue</h4>
                    <div className="bars">
                      <i style={{ "--bar": "62%" } as CSSProperties}></i>
                      <i style={{ "--bar": "79%" } as CSSProperties}></i>
                      <i style={{ "--bar": "100%" } as CSSProperties}></i>
                    </div>
                    <div className="months">
                      <span>Apr · £110k</span>
                      <span>May · £140k</span>
                      <span>Jun · £178k</span>
                    </div>
                  </div>
                  <div
                    className="dashboard-chart margin-chart"
                    role="img"
                    aria-label="Gross margin rose from 28% in April to 31% in May and 34% in June."
                  >
                    <h4>Gross margin</h4>
                    <div className="bars">
                      <i style={{ "--bar": "70%" } as CSSProperties}></i>
                      <i style={{ "--bar": "77.5%" } as CSSProperties}></i>
                      <i style={{ "--bar": "85%" } as CSSProperties}></i>
                    </div>
                    <div className="months">
                      <span>Apr · 28%</span>
                      <span>May · 31%</span>
                      <span>Jun · 34%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="divider" aria-hidden="true">
                <span className="knob">‹ ›</span>
              </div>
              <input
                id="reveal"
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                aria-label="Before and after comparison"
                aria-describedby="compare-help"
              />
            </div>
            <div className="compare-jumps">
              <button type="button" data-reveal="100">
                Show spreadsheet
              </button>
              <button type="button" data-reveal="0">
                Show dashboard
              </button>
            </div>
            <p className="compare-note" id="compare-help">
              Drag the handle or use the arrow keys. Figures are illustrative.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Why Puma?</p>
            <h2>Accountancy without the unnecessary complication.</h2>
            <p className="lede">
              The aim is simple: provide reliable financial support, explain
              things clearly and be there when you need help.
            </p>
            <div className="values">
              <article>
                <h3>Personal</h3>
                <p>
                  A direct relationship with someone who gets to know you, your
                  business and how you prefer to work.
                </p>
              </article>
              <article>
                <h3>Straightforward</h3>
                <p>
                  Clear explanations and practical advice, without making
                  accountancy more complicated than it needs to be.
                </p>
              </article>
              <article>
                <h3>Proactive</h3>
                <p>
                  Support that goes beyond deadlines and looks at what your
                  numbers mean for the business going forward.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="testimonial section" id="testimonials">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Feedback</p>
              <h2>Built on good relationships.</h2>
              <p className="lede">
                Good accountancy is about more than producing the right numbers.
                It is about being approachable, reliable and giving clients the
                confidence to ask when they need help.
              </p>
              <a className="text-link" href="/testimonials">
                Read our testimonials
              </a>
            </div>
            <blockquote>
              <p className="quote-text">
                We have had a great experience with Puma Business Services. Dan
                is reliable, knowledgeable and always happy to help.
              </p>
              <footer>Cav · Owner, Peak Precision Football</footer>
            </blockquote>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Let&apos;s talk</p>
              <h2>Looking for more from your accountant?</h2>
              <p className="lede">
                Whether you need help staying on top of the essentials or want a
                better understanding of your business finances, get in touch for
                an initial conversation about how Puma could help.
              </p>
            </div>
            <div className="contact-card">
              <h3>Get in touch</h3>
              <p>
                daniel@puma-bs.co.uk
                <br />
                07356 015027
              </p>
              <a className="button" href="/contact">
                Contact Puma
              </a>
            </div>
          </div>
        </section>
        <RedesignInteractions page="home" />
      </div>
    </div>
  );
}
