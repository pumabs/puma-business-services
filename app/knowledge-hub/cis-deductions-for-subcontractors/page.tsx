import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Estimate } from "../BusinessTools";
import "../guide.css";
import "../tools.css";
import "../business.css";
export const metadata={
  "title": "CIS explained. Why did a £1,000 invoice bring in £840?",
  "description": "Check the deduction on a subcontractor payment and match it to your invoice and statement.",
  "alternates": {
    "canonical": "/knowledge-hub/cis-deductions-for-subcontractors"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Construction</div>
<h1>CIS explained.<br /><em>Why did £1,000 become £840<i>?</i></em></h1>
<p>Your contractor paid £160 less than you invoiced. Check whether the difference is a CIS deduction before you chase a late payment.</p><a className="btn" href="#try">Check a payment &nbsp; ↓</a>
<small>3 min read</small></div>
<div className="sheet"><span className="pin">20% CIS</span>
<div className="tag">Payment breakdown</div>
<div className="pair">Invoice total<b>£1,000</b></div>
<div className="chart"><span style={{width:"100%"}}></span></div>
<div className="pair">Paid to you<b>£840</b></div>
<div className="chart"><span style={{width:"84%"}}></span><i style={{flex:"1"}}></i></div>
<div className="foot">£160 withheld on £800 after excluding £200 of qualifying materials.</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£1,000</b><span>Invoice excluding VAT</span></div>
<div><b>£200</b><span>Qualifying materials</span></div>
<div><b>£800</b><span>Subject to CIS</span></div>
<div><b>£160</b><span>Deduction at 20%</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">Deduction base</a><a href="#try">Check a payment</a><a href="#part2">Match three records</a><a href="#part3">Reporting deductions</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>You finish a job, invoice the contractor and receive £160 less than expected. Is the invoice overdue, or has the contractor already accounted for the difference under the Construction Industry Scheme?</p>
<h2 id="part1">Check the deduction base first</h2>
<p>Assume the work falls within CIS, no VAT is charged and the contractor has verified a 20% deduction rate. Your £1,000 invoice includes £200 of qualifying materials you bought directly for this job. You have receipts for the full £200.</p>
<p>The contractor takes the £200 materials cost out of the calculation, leaving £800 subject to CIS. You still receive the £200 for materials. At 20%, the deduction is £160 and the bank payment is £840. Exclude the qualifying direct cost only. A markup stays in the calculation.</p><Estimate kind="cis" />
<h2 id="part2">Match three records</h2>
<p>Compare the invoice and bank receipt with the contractor’s payment and deduction statement. When a deduction is made, the contractor must issue the statement within 14 days of the end of the tax month. Record the full sale and the deduction separately. If you record only £840 of income, you lose sight of both the real job value and the tax already withheld.</p>
<p>If the statement shows £200 deducted instead, check whether the contractor accepted your materials evidence. Ask for an explanation while the paperwork is easy to find.</p>
<h2 id="part3">Know which rules apply to you</h2>
<p>Verified gross payment status generally means no deduction. The standard rate is 20%, while a higher 30% rate can apply if HMRC cannot verify you. The deduction is an advance towards tax liabilities. Your final position depends on your business structure and results.</p>
<p>Sole traders normally report deductions through Self Assessment. Limited companies report cumulative CIS deductions suffered through an Employer Payment Summary (EPS) for offset against payroll liabilities. Do not put these deductions on the Company Tax Return as tax paid. Keep the two routes separate, and check construction VAT reverse charge rules independently.</p>
<blockquote>For every contractor, keep a monthly folder containing invoices, receipts, statements and payment dates. Ask for a replacement statement if one is missing.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/what-you-must-do-as-a-cis-subcontractor/get-paid" target="_blank" rel="noopener">CIS payments ↗</a><a href="https://www.gov.uk/what-you-must-do-as-a-cis-contractor/make-deductions-and-pay-subcontractors" target="_blank" rel="noopener">Contractor deductions ↗</a><a href="https://www.gov.uk/what-you-must-do-as-a-cis-subcontractor/pay-tax-and-claim-back-deductions" target="_blank" rel="noopener">CIS tax credit ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="cis-deductions-for-subcontractors" /></article></div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Need help matching CIS payments?</h2>Bring your invoices, materials receipts and deduction statements.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}