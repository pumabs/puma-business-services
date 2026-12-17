import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../PracticePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "Your first bank reconciliation in Xero",
  "description": "Practise matching one bank payment to two invoices and spot a convincing wrong match.",
  "alternates": {
    "canonical": "/knowledge-hub/xero-bank-reconciliation"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Xero</div>
<h1>Your first bank reconciliation <em>in Xero<i>.</i>
</em>
</h1>
<p>A customer pays two invoices in one go. How do you clear both invoices without recording the sale twice?</p>
<a className="btn" href="#try">Practise a match &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">Find & Match</span>
<div className="tag">One customer payment</div>
<div className="pair">Bank receipt<b>£900</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Invoice 104<b>£600</b>
</div>
<div className="chart">
<span style={{width:"66.667%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">Invoice 105 accounts for the remaining £300. Check the remittance before confirming.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£900</b>
<span>Bank receipt</span>
</div>
<div>
<b>£600</b>
<span>Invoice 104</span>
</div>
<div>
<b>£300</b>
<span>Invoice 105</span>
</div>
<div>
<b>£0</b>
<span>Left to allocate</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Opening checks</a>
<a href="#part2">Match or create</a>
<a href="#try">Practise a match</a>
<a href="#part3">Final checks</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Start with a single invoice. The bank feed shows £600 from a customer. You already raised a £600 invoice in Xero. Click the wrong option and the bank can appear reconciled while the customer still shows as owing you money.</p>
<h2 id="part1">Start with a day you can check</h2>
<p>Pick a date when you have the bank’s own statement. Confirm that the feed covers the right bank account and currency, and that the starting balance makes sense. Check the import dates if you previously uploaded a file by hand. An overlap can bring the same payment in twice.</p>
<p>Open the bank account’s reconciliation screen. Work through a short period first so you can investigate differences while you remember the transactions.</p>
<h2 id="part2">Match an existing entry before creating one</h2>
<p>For the £600 receipt, check the suggested invoice against the customer, reference and amount. If the correct invoice already exists, match the receipt to it. If Xero suggests the wrong one, use Find & Match to look for the right transaction.</p>
<p>If a customer pays £900 against invoices of £600 and £300, match the single bank payment to both invoices. Creating a new sale for £900 could duplicate income and leave both invoices outstanding.</p>
<p>For a genuinely new purchase, check there is no bill or payment already recorded before creating a spend transaction. Moving money between two bank accounts belonging to the business needs recording as a transfer so it does not inflate sales.</p>
<Planner index={1} />
<h2 id="part3">Finish with two independent checks</h2>
<p>Compare the statement balance in Xero with the bank’s closing balance on the same date. Then open the customer’s account and confirm the paid invoices have cleared. Investigate remaining differences, including outstanding items and fees, before changing balances.</p>
<blockquote>If an old mistake affects a filed VAT period, pause before removing or redoing the entry. Give your accountant the statement date, amount and invoice reference so they can trace it.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://central.xero.com/0/guide/a5B3m00000F5CItEAN/keep-your-bank-records-accurate-and-up-to-date" target="_blank" rel="noopener">Xero reconciliation ↗</a>
<a href="https://central.xero.com/0/article/Reconcile-a-bank-statement-line-using-Find-Match?userregion=true" target="_blank" rel="noopener">Find & Match ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check current rules and your own circumstances before acting.</p>
<ReviewPanel slug="xero-bank-reconciliation" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Something still outstanding?</h2>Bring the statement date, payment reference and invoice numbers. We’ll help you trace the difference.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
