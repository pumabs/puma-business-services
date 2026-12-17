import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Diary } from "../BusinessTools";
import "../guide.css";
import "../tools.css";
import "../business.css";
export const metadata={
  "title": "Your 2027 tax diary for a small business",
  "description": "Filter key dates for your company, personal tax and payroll. See which payments need an early start.",
  "alternates": {
    "canonical": "/knowledge-hub/small-business-tax-dates-2027"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Deadlines</div>
<h1>Your 2027 tax diary <em>for a small business<i>.</i></em></h1>
<p>Keep company, personal and payroll dates separate. Filter the diary to see which deadlines to prepare for first.</p><a className="btn" href="#try">Explore the diary &nbsp; ↓</a>
<small>3 min read</small></div>
<div className="sheet"><span className="pin">2027</span>
<div className="tag">January at a glance</div>
<div className="day"><b>01</b><span>January
<small>Corporation Tax example</small></span></div>
<div className="day"><b>31</b><span>January
<small>Online Self Assessment</small></span></div>
<div className="foot">The company example assumes a 31 March 2026 accounting period end.</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>1 Jan</b><span>Company tax example</span></div>
<div><b>31 Jan</b><span>Online Self Assessment</span></div>
<div><b>6 Jul</b><span>Benefits reporting</span></div>
<div><b>31 Jul</b><span>Second payment if due</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">January to April</a><a href="#try">Explore the diary</a><a href="#part2">July to October</a><a href="#part3">Your own deadlines</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>January can bring a personal tax bill and a company tax payment within weeks of one another. Keep separate calendar entries for the company, the individual and any payroll scheme. The deadlines below cover common UK situations.</p>
<h2 id="part1">January to April</h2>
<p>1 January 2027 is the normal Corporation Tax payment date for a non-instalment company whose accounting period ended 31 March 2026. Arrange cleared funds before the bank holiday. Its Company Tax Return would normally be due by 31 March 2027.</p>
<p>31 January is the usual online Self Assessment filing and balancing payment deadline for 2025/26. A first payment on account for 2026/27 may also fall due. This date is a Sunday in 2027, so check the payment method early.</p>
<p>5 April ends the 2026/27 personal tax year. From 6 April, mandatory payrolling generally starts for company cars, vans, related fuel and medical insurance. Check payroll settings before the first pay run.</p>
<p>From 6 April 2027, sole traders and landlords with qualifying income above £30,000 in 2025/26 generally need to use Making Tax Digital for Income Tax unless exempt. Check combined gross qualifying income before expenses. If you already started in 2026, keep your existing schedule.</p><Diary />
<h2 id="part2">July and October</h2>
<p>By 6 July, complete any required P11Ds and P11D(b) for 2026/27 and give employees the relevant information. Annual Class 1A National Insurance normally needs to reach HMRC by 22 July electronically or 19 July by cheque.</p>
<p>31 July is the usual second payment on account date. It falls on a Saturday. For both weekend Self Assessment payments, arrange for funds to arrive by the preceding working day unless using Faster Payments or an eligible card payment. If you need to notify HMRC that you must file for 2026/27, do so by 5 October 2027. The normal deadline for HMRC to receive a 2026/27 paper return is Sunday 31 October 2027. Check whether you must file digitally.</p>
<h2 id="part3">Add the dates unique to you</h2>
<p>Most quarterly VAT returns and payments are due one calendar month and seven days after the period ends. Confirm your dates in the VAT account. Add Companies House deadlines separately.</p>
<blockquote>For every deadline, set an earlier reminder to request records and another to approve the figures. Record who will pay and who will check the receipt.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/self-assessment-tax-returns/deadlines" target="_blank" rel="noopener">Filing dates ↗</a><a href="https://www.gov.uk/understand-self-assessment-bill/payments-on-account" target="_blank" rel="noopener">Payments on account ↗</a><a href="https://www.gov.uk/employer-reporting-expenses-benefits/deadlines" target="_blank" rel="noopener">Benefits dates ↗</a><a href="https://www.gov.uk/prepare-file-annual-accounts-for-limited-company" target="_blank" rel="noopener">Company deadlines ↗</a><a href="https://www.gov.uk/submit-vat-return" target="_blank" rel="noopener">VAT filing ↗</a><a href="https://www.gov.uk/guidance/prepare-for-mandatory-payrolling-of-benefits-in-kind" target="_blank" rel="noopener">Payroll changes ↗</a><a target="_blank" rel="noopener" href="https://www.gov.uk/pay-corporation-tax">Pay Corporation Tax ↗</a><a target="_blank" rel="noopener" href="https://www.gov.uk/pay-self-assessment-tax-bill">Pay Self Assessment ↗</a><a target="_blank" rel="noopener" href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax">Making Tax Digital ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="small-business-tax-dates-2027" /></article></div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Want a diary built around your business?</h2>We can map your accounting periods, VAT quarters and payroll dates.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}