import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Estimate } from "../BusinessTools";
import "../guide.css";
import "../tools.css";
import "../business.css";
export const metadata={
  "title": "Salary or dividends in 2027/28?",
  "description": "Estimate the personal tax on a dividend and see what to include when comparing it with salary.",
  "alternates": {
    "canonical": "/knowledge-hub/salary-dividends-2027-28"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Limited companies</div>
<h1>Salary or dividends <em>in 2027/28<i>?</i></em></h1>
<p>A £5,000 payment from the company can leave very different amounts in your pocket. Start with the dividend, then compare the full cost of salary.</p><a className="btn" href="#try">Estimate dividend tax &nbsp; ↓</a>
<small>3 min read</small></div>
<div className="sheet"><span className="pin">2027/28</span>
<div className="tag">Basic-rate example</div>
<div className="pair">Dividend paid<b>£5,000</b></div>
<div className="chart"><span style={{width:"100%"}}></span></div>
<div className="pair">After personal tax<b>£4,516.25</b></div>
<div className="chart"><span style={{width:"90.325%"}}></span><i style={{flex:"1"}}></i></div>
<div className="foot">£483.75 of personal tax, assuming the full £500 dividend allowance is available.</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£5,000</b><span>Dividend received</span></div>
<div><b>£500</b><span>Allowance remaining</span></div>
<div><b>£4,500</b><span>Taxed at 10.75%</span></div>
<div><b>£483.75</b><span>Personal tax</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">What you can pay</a><a href="#part2">Dividend example</a><a href="#try">Estimate dividend tax</a><a href="#part3">Compare both routes</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>A director wants an extra £5,000. The company has £5,000 in the bank. Those figures look like a match until you ask how much profit is available and what the payment will cost both parties.</p>
<h2 id="part1">Start with what you can legally pay</h2>
<p>Salary is paid through payroll for work done. It may reduce the company’s taxable profit, with employer National Insurance potentially adding to the cost. A dividend goes to shareholders from available distributable profits and does not reduce Corporation Tax.</p>
<p>Check the latest accounts, tax provision, previous distributions and share rights. Cash earmarked for VAT or suppliers is a poor measure of what can safely be distributed.</p>
<h2 id="part2">Follow one dividend through the numbers</h2>
<p>For 2027/28, assume an England-based shareholder has used their personal allowance, has the full £500 dividend allowance left and has enough basic-rate band for the entire payment.</p>
<p>On a £5,000 dividend, £4,500 would bear tax at the published ordinary dividend rate of 10.75%. That is £483.75 of personal tax, leaving £4,516.25 after setting it aside. The £500 allowance still uses part of the tax band. Another job, rental income or earlier dividends could change this result.</p><Estimate kind="dividend" />
<h2 id="part3">Compare like with like</h2>
<p>Ask what it costs the business to deliver the same after-tax amount as salary. Include employer contributions, the company’s tax saving and any Employment Allowance entitlement. A company whose only employee liable for employer National Insurance is its sole director generally cannot claim that allowance.</p>
<p>Qualifying years for the State Pension and your need for regular earnings may also matter. If you proceed, keep minutes of the dividend decision and issue a voucher to each recipient.</p>
<blockquote>Bring your latest payslip, dividend records and management accounts to the discussion. Compare both routes before moving money out of the company.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances" target="_blank" rel="noopener">2027/28 tax rates ↗</a><a href="https://www.gov.uk/running-a-limited-company/taking-money-out-of-a-limited-company" target="_blank" rel="noopener">Paying directors ↗</a><a href="https://www.gov.uk/government/publications/employment-allowance-more-detailed-guidance/single-director-companies-and-employment-allowance-further-employer-guidance" target="_blank" rel="noopener">Employment Allowance ↗</a><a target="_blank" rel="noopener" href="https://www.gov.uk/tax-on-dividends">Dividend allowance and bands ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="salary-dividends-2027-28" /></article></div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Considering your next payment?</h2>Bring your latest payslip, dividend paperwork and management accounts.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}