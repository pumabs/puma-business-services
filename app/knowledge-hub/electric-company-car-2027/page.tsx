import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import Image from "next/image";
import Calculator from "./Calculator";
import "../guide.css";

export const metadata = {
  title: "Is an electric company car worth it in 2027?",
  description: "Compare electric and petrol company car tax for 2027/28. Estimate your monthly income tax and your employer’s Class 1A National Insurance.",
  alternates: {canonical: "/knowledge-hub/electric-company-car-2027"}
};

export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag"><Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Vehicles</div>
<h1>Is an electric<br />company car<br /><em>worth it in 2027<i>?</i></em></h1>
<p>At a 20% income tax rate, a £40,000 electric car could cost you £33 a month in income tax. What will your company pay, and how do you compare two lease quotes?</p><a className="btn" href="#estimate">Try the calculator &nbsp; ↓</a>
<small>2027/28 tax year</small></div>
<Image className="ev-art" src="/puma-electric-car.svg" width={560} height={450} unoptimized alt="Electric car charging beside the hills at sunset" /></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£40,000</b><span>Taxable list price</span></div>
<div><b>£2,000</b><span>Annual taxable benefit</span></div>
<div><b>£400</b><span>Driver’s annual tax at 20%</span></div>
<div><b>£300</b><span>Employer’s annual NI at 15%</span></div></div></div>

<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#price">Taxable price</a><a href="#estimate">Company car calculator</a><a href="#cost">Company costs</a><a href="#dates">Handover dates</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>A low monthly lease payment tells you very little about the tax on a company car. To compare two electric cars properly, put the driver’s payslip on one side of the page and the company’s cash costs on the other.</p>
<h2 id="price">Start with the car’s taxable price</h2>
<p>For a fully electric car available for private use throughout 2027/28 (6 April 2027 to 5 April 2028), the zero-emission benefit percentage is 5%. Ask the dealer for the P11D value. This generally starts with the original UK list price including VAT and delivery. Include taxable accessories and leave out the first registration fee. A dealer discount or cheap lease will usually leave that starting figure unchanged.</p>
<p>Take a £40,000 car with no employee contributions. At 5%, the taxable benefit is £2,000. A driver paying 20% on the whole benefit would pay £400 a year, about £33 a month. At 40% the annual amount would be £800. The driver does not receive £2,000 in extra cash.</p><Calculator />
<h2 id="cost">What does the company pay?</h2>
<p>At a 15% Class 1A National Insurance rate the £2,000 benefit on the original £40,000 EV costs the employer £300 a year in National Insurance. Add the initial rental, regular rentals, insurance, charging, maintenance and possible excess mileage. Spread the upfront payment over the full term when comparing quotes.</p>
<p>A second EV with a £10,000 lower taxable price saves a basic-rate driver £100 a year at 5%. The employer also saves £75 in Class 1A NI. Just £7 extra a month in rentals would outweigh the employer’s £75 saving before other costs and taxes.</p>
<h2 id="dates">Check the handover dates</h2>
<p>From 6 April 2027, employers generally need to report taxable company car benefits through payroll and account for income tax and employer Class 1A NI in real time. Check HMRC’s exceptions if you cannot payroll a benefit. Keep the dates each car was actually available, particularly if one lease ends halfway through the tax year. Part-year availability can change the calculation. Check the first payslip and tax code for double counting.</p>
<blockquote>Ask for the taxable list price and a complete rental schedule for each option. Compare both with keeping a personal car and claiming eligible business mileage before signing.</blockquote>
<details id="sources">
<summary>HMRC guidance and legislation</summary><a href="https://www.gov.uk/government/publications/income-tax-increasing-the-appropriate-percentage-for-company-cars/taxation-of-company-cars-the-appropriate-percentage-for-tax-years-2025-to-2026-2026-to-2027-and-2027-to-2028" target="_blank" rel="noopener">Electric car percentages ↗</a><a href="https://www.gov.uk/guidance/how-to-work-out-the-benefit-of-a-company-car-480-chapter-12" target="_blank" rel="noopener">Car valuation ↗</a><a href="https://www.gov.uk/government/publications/changes-to-reporting-of-benefits-in-kind-from-april-2027" target="_blank" rel="noopener">Payroll changes ↗</a><a href="https://www.legislation.gov.uk/ukpga/1992/4/section/10" target="_blank" rel="noopener">Class 1A rules ↗</a><a href="https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances" target="_blank" rel="noopener">2027/28 tax rates ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="electric-company-car-2027" /></article></div>

<div className="band">
<div className="wrap flex contact">
<div>
<h2>Comparing two lease quotes?</h2>Bring us the list prices and rental schedules. We’ll help you compare the costs.</div><Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div>

</div>);
}
