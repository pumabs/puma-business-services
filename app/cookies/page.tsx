import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for Puma Business Services Limited, explaining how cookies and analytics are used on our website.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="cookies-page policy-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">Cookies</p>
            <h1>Cookie Policy</h1>
            <p className="lede">
              This policy explains how Puma Business Services Limited uses
              cookies and similar technologies on this website.
            </p>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap">
            <h2>What are cookies?</h2>
            <div className="page-content">
              <p>
                Cookies are small pieces of information stored on your device
                when you visit a website. They can be used for a variety of
                purposes, including remembering preferences and understanding
                how a website is used.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>How we use cookies</h2>
            <div className="page-content">
              <p>
                We currently use cookies and similar technologies for two
                purposes: to remember your cookie preference and, where you
                choose to allow it, to measure how our website is used through
                Google Analytics.
              </p>
              <p>
                We do not use advertising cookies, remarketing cookies or social
                media tracking pixels on this website.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Essential preference storage</h2>
            <div className="page-content">
              <p>
                When you choose to accept or reject analytics, your browser
                stores that choice so that we do not need to ask you again on
                every page.
              </p>
              <p>
                This preference is used only to remember your cookie choice and
                is not used for advertising or profiling.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Google Analytics</h2>
            <div className="page-content">
              <p>
                If you choose to accept analytics, we use Google Analytics 4 to
                understand how visitors use the Puma Business Services website.
              </p>
              <p>
                Google Analytics can collect information such as pages viewed,
                approximate location, device and browser information, traffic
                source, time spent on pages and interactions such as scrolling
                or outbound link clicks.
              </p>
              <p>
                We use this information to understand website performance and
                improve the content and experience we provide.
              </p>
              <p>
                Google Analytics is not loaded unless you choose to accept
                analytics through our cookie banner.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Analytics cookies</h2>
            <div className="page-content">
              <p>
                Where analytics is accepted, Google Analytics may place
                first-party cookies such as _ga and related cookies on your
                device. These are used to distinguish users, sessions and
                website interactions for analytics purposes.
              </p>
              <p>
                The exact cookies used and their duration can vary depending on
                Google&#x27;s current Analytics configuration.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Your choice</h2>
            <div className="page-content">
              <p>
                When you first visit the website, you can choose either Accept
                analytics or Reject analytics.
              </p>
              <p>
                If you reject analytics, Google Analytics will not be loaded by
                our website.
              </p>
              <p>
                You can also remove your saved website data or cookie
                preferences through your browser settings. If you do this, the
                website may ask for your analytics preference again the next
                time you visit.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Google and your information</h2>
            <div className="page-content">
              <p>
                Google Analytics is provided by Google. Where analytics is
                enabled, information may be processed by Google in accordance
                with Google&#x27;s own privacy and data-processing terms.
              </p>
              <p>
                You can find further information about how Google uses
                information from websites and services that use Google
                technologies on Google&#x27;s privacy and business data pages.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Changes to this policy</h2>
            <div className="page-content">
              <p>
                We may update this Cookie Policy if the technologies or services
                used on our website change.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Contact us</h2>
            <div className="page-content">
              <p>
                If you have any questions about our use of cookies or analytics,
                please contact:
              </p>
              <p>Puma Business Services Limited</p>
              <p>29 Lansdowne Road</p>
              <p>Buxton</p>
              <p>Derbyshire</p>
              <p>SK17 6RR</p>
              <p>Email: daniel@puma-bs.co.uk</p>
              <p>Last updated: September 2026</p>
              <a className="text-link" href="/contact">
                Contact Puma
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
