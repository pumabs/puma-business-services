import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../BusinessPlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "Which business records should you keep, and for how long?",
  "description": "Trace a sale from invoice to bank deposit and check which retention rules apply.",
  "alternates": {
    "canonical": "/knowledge-hub/business-records-checklist"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Bookkeeping</div>
<h1>Business records.<br/>
<em>What should you keep<i>?</i>
</em>
</h1>
<p>Can you trace a payment from your bank statement to the original invoice? Try a quick check of your records and see how long to keep them.</p>
<a className="btn" href="#try">Try the checklist &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">One online sale</span>
<div className="tag">Payment reconciliation</div>
<div className="pair">Customer paid<b>£1,000</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Bank received<b>£970</b>
</div>
<div className="chart">
<span style={{width:"97%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">The provider’s statement explains the missing £30. Keep it with the sales record.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£1,000</b>
<span>Gross sale</span>
</div>
<div>
<b>£30</b>
<span>Processing fee</span>
</div>
<div>
<b>£970</b>
<span>Bank deposit</span>
</div>
<div>
<b>£0</b>
<span>Unexplained difference</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Evidence</a>
<a href="#part2">Retention dates</a>
<a href="#try">Try the checklist</a>
<a href="#part3">Monthly routine</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Try picking a payment from three months ago. Can you find the invoice, explain what it was for and show when it was paid? If the only evidence is a bank line marked “card purchase”, your records may be hard to defend.</p>
<h2 id="part1">Keep the story behind the payment</h2>
<p>For sales, keep invoices, credit notes, till reports and payment processor statements. For purchases, keep supplier invoices, receipts and a short business explanation where the purpose is unclear. Save bank and card statements, loan agreements and details of assets bought or sold.</p>
<p>If you receive £970 for £1,000 of online sales, keep the payment provider’s settlement report showing the £30 fee. A bank statement alone cannot tell you whether that £30 was a fee, a refund or a missing payment.</p>
<h2 id="part2">Use the right retention date</h2>
<p>A sole trader who files on time usually needs to keep business records for at least five years after the relevant 31 January filing deadline. For 2025/26 that normally means keeping them through 31 January 2032.</p>
<p>Check the separate late-filing rules if your return was late.</p>
<p>A limited company generally keeps accounting records for six years from the end of the last financial year they relate to. Keep VAT records for at least six years in most cases. Where digital records are required, keep them in the required format. Some situations require longer, including certain long-term assets and open checks. Payroll and statutory company records have separate requirements.</p>
<Planner index={3} />
<h2 id="part3">Make retrieval a monthly habit</h2>
<p>Create a folder for the financial year and a subfolder for each month. Give files a date, supplier and invoice number. Restrict access, keep a separate backup and test whether you can restore a sample. Before cancelling software, export records and check that attachments are readable.</p>
<blockquote>Choose one sale, one expense and one asset purchase this week. If someone else could follow all three from invoice to payment without asking you, your filing system is doing its job.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/running-a-limited-company/company-and-accounting-records" target="_blank" rel="noopener">Company records ↗</a>
<a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener">Sole trader records ↗</a>
<a href="https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records" target="_blank" rel="noopener">VAT records ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="business-records-checklist" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Missing a piece of the puzzle?</h2>Bring a sample sale, purchase and bank statement. We’ll help you match them up.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
