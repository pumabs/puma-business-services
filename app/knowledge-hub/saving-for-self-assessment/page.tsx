import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../Planners";
import "../guide.css";
import "../tools.css";
export const metadata={
  "title": "How much should I put aside for my first tax bill?",
  "description": "See why a £4,000 bill can mean £6,000 due in January, then plan your savings.",
  "alternates": {
    "canonical": "/knowledge-hub/saving-for-self-assessment"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Personal tax</div>
<h1>How much should I put aside for <em>my first tax bill<i>?</i></em></h1>
<p>A £4,000 tax bill can mean finding £6,000 in January. See where the extra £2,000 goes and work out how much to save before the deadline.</p><a className="btn" href="#try">Plan your savings &nbsp; ↓</a>
<small>3 min read</small></div>

<div className="sheet"><span className="pin">2025/26 return</span>
<div className="tag">Payment timeline</div>
<div className="pair">31 January 2027<b>£6,000</b></div>
<div className="chart"><span style={{width:"66.666%"}}></span><i style={{flex:"1"}}></i></div>
<div className="pair">31 July 2027<b>£2,000</b></div>
<div className="chart"><i style={{width:"33.333%"}}></i></div>
<div className="foot"><span style={{color:"#ede0ff"}}>●</span> 2025/26 bill &nbsp; <span style={{color:"#ff6475"}}>●</span> Towards 2026/27</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£4,000</b><span>2025/26 tax and Class 4 NI</span></div>
<div><b>£2,000</b><span>First payment on account</span></div>
<div><b>£6,000</b><span>Due 31 January 2027</span></div>
<div><b>£2,000</b><span>Due 31 July 2027</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">Build a reserve</a><a href="#part2">Payments on account</a><a href="#part3">Plan your transfers</a><a href="#try">Savings planner</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>Your first January payment can be much larger than the tax on your first year’s profit. The surprise is often an advance payment towards the following year. Here’s how to see it coming.</p>
<h2 id="part1">Build your reserve from profit</h2>
<p>Start with a year-to-date estimate of taxable profit. Include income you expect to recognise by the year end under your accounting method and identify costs that may need a tax adjustment. Bring in other income, including employment, and any tax already deducted. Someone using their personal allowance in a day job may need a very different savings rate from a full-time sole trader.</p>
<p>Keep VAT separate. A pot that also has to pay your next VAT bill can look reassuringly full until both payments fall due.</p>
<h2 id="part2">How a £4,000 bill becomes £6,000</h2>
<p>Imagine your 2025/26 Income Tax and Class 4 National Insurance bill is £4,000. You have made no advance payments, the full amount counts towards payments on account and there are no other charges.</p>
<p>By 31 January 2027 you would usually owe £4,000 for 2025/26 plus £2,000 towards 2026/27. Another £2,000 would follow by 31 July 2027. Both £2,000 payments count towards the later bill.</p>
<p>Both deadlines fall at weekends. Aim for the money to reach HMRC by Friday 29 January and Friday 30 July 2027. HMRC makes exceptions to the preceding working day rule for Faster Payments and card payments. Check your payment method and bank limits.</p>
<p>Payments on account generally don’t apply if the previous year’s relevant tax amount was under £1,000 or more than 80% of the tax owed was collected outside Self Assessment.</p>
<h2 id="part3">Make the monthly transfer manageable</h2>
<p>With £2,400 already saved and two transfers left before a £6,000 deadline, you need another £1,800 per transfer. Update the calculation monthly. If profits fall, you may be able to reduce payments on account, but interest can follow if you reduce them too far.</p><Planner tax />
<blockquote>Open your latest HMRC statement and put each payment date in the diary with its own savings target. Filing early gives you more time to plan.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/understand-self-assessment-bill/payments-on-account" target="_blank" rel="noopener">Payments on account ↗</a><a href="https://www.gov.uk/self-assessment-tax-returns/deadlines" target="_blank" rel="noopener">Filing dates ↗</a><a href="https://www.gov.uk/pay-self-assessment-tax-bill">How and when to pay HMRC ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="saving-for-self-assessment" /></article></div>

<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Unsure what you’ll owe in January?</h2>Bring your latest figures and HMRC statement. We’ll help you plan for both payments.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}