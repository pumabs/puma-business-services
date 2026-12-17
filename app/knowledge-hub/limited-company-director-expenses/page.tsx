import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Estimate } from "../BusinessTools";
import "../guide.css";
import "../tools.css";
import "../business.css";
export const metadata={
  "title": "Which expenses can my limited company claim?",
  "description": "Check the business purpose of a purchase and estimate its cost after Corporation Tax relief.",
  "alternates": {
    "canonical": "/knowledge-hub/limited-company-director-expenses"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Limited companies</div>
<h1>Which expenses can my <em>limited company claim<i>?</i></em></h1>
<p>A company card tells you who paid. The reason for the purchase helps decide whether the company can deduct it.</p><a className="btn" href="#try">Try the cost calculator &nbsp; ↓</a>
<small>3 min read</small></div>
<div className="sheet"><span className="pin">19% example</span>
<div className="tag">Annual software cost</div>
<div className="pair">Purchase price<b>£600</b></div>
<div className="chart"><span style={{width:"100%"}}></span></div>
<div className="pair">Cost after tax relief<b>£486</b></div>
<div className="chart"><span style={{width:"81%"}}></span><i style={{flex:"1"}}></i></div>
<div className="foot">The tax saving is £114. The company still pays the full £600 to the supplier.</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£600</b><span>Software subscription</span></div>
<div><b>19%</b><span>Assumed tax rate</span></div>
<div><b>£114</b><span>Corporation Tax saved</span></div>
<div><b>£486</b><span>Cost after relief</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">Business purpose</a><a href="#part2">Tax relief</a><a href="#try">Try the cost calculator</a><a href="#part3">Personal payments</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>A director pays for a laptop, a client lunch and a personal supermarket shop on the same company card. All three appear on the bank feed. They need three different conversations.</p>
<h2 id="part1">Start with the purpose</h2>
<p>For a trading expense to reduce taxable profits, the company generally needs to incur it wholly and exclusively for its trade. Some costs have specific restrictions. Write down why the company paid, who benefited and whether there was a private element.</p>
<p>The laptop might be equipment that belongs on the asset register. Check capital allowances and any private use. A lunch entertaining a prospective customer is generally disallowed for Corporation Tax, even if you discussed a contract. A director’s private grocery bill needs separating from business costs and may belong on the director’s loan account. Check any tax, payroll and reporting consequences before treating it as a loan.</p>
<h2 id="part2">A deduction is worth less than the purchase</h2>
<p>Say the company pays £600 for an allowable annual software subscription, all relating to this accounting period. If the whole deduction saves tax at 19%, the saving is £114. The business still bears £486, ignoring VAT. Would you buy the software if someone offered a £114 discount? The 19% rate is an assumption. Associated companies, short periods and marginal relief can change the saving.</p><Estimate kind="expense" />
<h2 id="part3">What if you paid personally?</h2>
<p>Keep the invoice, explain the business purpose and submit an expense claim. When the company reimburses you, match that payment to the claim. Recording the receipt and then entering the reimbursement as another purchase would double the cost.</p>
<p>VAT recovery and any employment benefit are separate checks. An allowable business expense does not automatically give you a VAT claim.</p>
<blockquote>Spend ten minutes reviewing the last five card transactions with unclear descriptions. A note made now is usually more useful than a guess at year end.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/guidance/company-expenses-you-can-deduct-before-paying-corporation-tax" target="_blank" rel="noopener">Company expenses ↗</a><a href="https://www.gov.uk/expenses-and-benefits-cash-sum-payments/rules-for-business-expenses" target="_blank" rel="noopener">Expense claims ↗</a><a href="https://www.gov.uk/capital-allowances" target="_blank" rel="noopener">Capital allowances ↗</a><a target="_blank" rel="noopener" href="https://www.gov.uk/corporation-tax-rates">Corporation Tax rates ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="limited-company-director-expenses" /></article></div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Unsure about a purchase?</h2>Bring the invoice and tell us how you use it in the business.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}