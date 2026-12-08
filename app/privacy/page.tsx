import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Puma Business Services",
  description:
    "Privacy policy for Puma Business Services Limited, explaining how we collect, use and protect personal information.",
};

export default function Page() {
  return (
    <div className="puma-redesign">
      <div id="main-content" className="privacy-page policy-page" tabIndex={-1}>
        <header className="page-head">
          <div className="wrap">
            <p className="eyebrow">Privacy</p>
            <h1>Privacy Policy</h1>
            <p className="lede">
              How Puma Business Services Limited collects, uses and protects
              personal information.
            </p>
          </div>
        </header>
        <section className="page-section">
          <div className="wrap">
            <h2>Who We Are</h2>
            <div className="page-content">
              <p>
                Puma Business Services Limited is an accountancy and business
                support practice registered in England and Wales under company
                number 16289091. Our registered office is 29 Lansdowne Road,
                Buxton, Derbyshire, SK17 6RR.
              </p>
              <p>
                For data protection purposes, Puma Business Services Limited is
                the controller of personal information that we collect and use
                in connection with our own business activities.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Information We May Collect</h2>
            <div className="page-content">
              <p>
                Depending on your relationship with us, we may collect
                information such as your name, contact details, business
                information, financial information and other information that
                you provide to us when making an enquiry or engaging us to
                provide services.
              </p>
              <p>
                Where we provide accountancy, tax, payroll or other professional
                services, we may need to process additional personal and
                financial information in order to carry out that work.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>How We Use Your Information</h2>
            <div className="page-content">
              <p>
                We use personal information where necessary to respond to
                enquiries, provide our services, administer our relationship
                with clients, meet our legal and regulatory obligations,
                maintain our business records and operate Puma Business Services
                Limited.
              </p>
              <p>
                The lawful basis we rely on will depend on the circumstances and
                may include performance of a contract, compliance with a legal
                obligation, our legitimate interests or your consent where
                consent is appropriate.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Sharing Your Information</h2>
            <div className="page-content">
              <p>
                We do not sell personal information. We may share information
                where necessary with organisations involved in providing our
                services or operating our business, including HM Revenue &amp;
                Customs, Companies House, payroll or pension providers,
                professional software providers and other relevant third
                parties.
              </p>
              <p>
                We may also disclose information where required by law,
                regulation or a professional obligation.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Keeping Your Information Secure</h2>
            <div className="page-content">
              <p>
                We take appropriate steps to protect personal information
                against unauthorised access, loss, misuse or disclosure.
                Information is only retained for as long as reasonably necessary
                for the purpose for which it was collected and to meet
                applicable legal, regulatory and professional requirements.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Your Rights</h2>
            <div className="page-content">
              <p>
                UK data protection law provides individuals with a number of
                rights in relation to their personal information. Depending on
                the circumstances, these may include the right to access,
                correct, erase or restrict the use of your information, object
                to certain processing and request the transfer of information.
              </p>
              <p>
                You also have the right to raise a concern with the Information
                Commissioner&#x27;s Office if you are unhappy with the way your
                personal information has been handled.
              </p>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Website, Cookies and Analytics</h2>
            <div className="page-content">
              <p>
                This website uses limited browser storage to remember your
                cookie and analytics preference.
              </p>
              <p>
                If you choose to accept analytics, we use Google Analytics 4 to
                help us understand how visitors use the website. This may
                include information such as pages viewed, approximate location,
                device and browser information, traffic source and website
                interactions.
              </p>
              <p>
                Google Analytics is not loaded unless you choose to accept
                analytics through our cookie banner.
              </p>
              <p>
                We do not currently use advertising cookies, remarketing cookies
                or social media tracking pixels on this website.
              </p>
              <p>
                Further information about the cookies and analytics technologies
                used on this website, and how you can manage your choice, is
                available in our Cookie Policy.
              </p>
              <a className="text-link" href="/cookies">
                Read the Cookie Policy
              </a>
            </div>
          </div>
        </section>
        <section className="page-section">
          <div className="wrap">
            <h2>Contact Us</h2>
            <div className="page-content">
              <p>
                If you have a question about this privacy policy or how we
                handle personal information, please contact:
              </p>
              <p>
                Puma Business Services Limited 29 Lansdowne Road Buxton
                Derbyshire SK17 6RR
              </p>
              <p>Last updated: August 2026</p>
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
