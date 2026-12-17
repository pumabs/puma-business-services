import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../GuidePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
export const metadata={
  "title": "What should a tradesperson charge for a day’s work?",
  "description": "Allow for quoting, travel and overheads, then see how your target margin changes the price.",
  "alternates": {
    "canonical": "/knowledge-hub/minimum-day-rate"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Pricing</div>
<h1>What should you charge <em>for a day’s work<i>?</i>
</em>
</h1>
<p>You spend Fridays quoting, ordering and travelling. Can four paid days still cover your costs and pay you what you need?</p>
<a className="btn" href="#try">Find your day rate &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">20% margin</span>
<div className="tag">One billable day</div>
<div className="pair">Selling price<b>£312.50</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Time and overheads<b>£250</b>
</div>
<div className="chart">
<span style={{width:"80%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">That leaves £62.50 per paid day after allowing for your own time and overheads.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>45</b>
<span>Working weeks</span>
</div>
<div>
<b>180</b>
<span>Billable days</span>
</div>
<div>
<b>£9,000</b>
<span>Annual overheads</span>
</div>
<div>
<b>£36,000</b>
<span>Target before tax</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Billable days</a>
<a href="#part2">Margin vs markup</a>
<a href="#try">Find your day rate</a>
<a href="#part3">Pricing a job</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>If you charge £250 a day, work five days a week and take seven weeks off, you might expect to invoice £56,250. What happens when one day each week disappears into quotes, travel, ordering and paperwork?</p>
<h2 id="part1">Count the days you actually sell</h2>
<p>Forty-five working weeks at four paid days a week gives you 180 billable days. At £250 a day, that produces £45,000 of sales. The missing day each week has changed your annual revenue by £11,250.</p>
<p>Now allow £9,000 for insurance, vehicle costs, tools, software and other overheads. Assuming you recover direct job costs separately, that leaves £36,000 for your own time before personal tax. If £36,000 was your target, £250 covers the plan exactly. There is no spare margin for a callback or a quiet month.</p>
<h2 id="part2">Decide what you want left over</h2>
<p>Suppose you want to keep 20% of the selling price after covering your time and overheads. Divide £250 by 0.80. Your target selling rate is £312.50.</p>
<p>Adding 20% to £250 would give you £300. The £50 left over is only 16.7% of the selling price. The difference between markup and margin matters when you repeat it across the year.</p>
<Planner index={0} />
<h2 id="part3">Price the whole job</h2>
<p>Add materials, hired equipment and subcontractors where needed. If you apply a margin to the entire job, start with the underlying £250 day cost so you do not build the same margin into labour twice. Deal with VAT separately.</p>
<p>At the end of the next job, record the hours spent visiting the site, collecting parts and putting things right. Check whether your assumed four paid days a week stand up.</p>
<blockquote>Take the last ten jobs in your diary and compare days quoted with days actually worked. A rate based on those records will tell you more than a competitor’s price list.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.business.gov.uk/export-from-uk/learn/categories/prepare-sell-new-country/winning-bids-and-expansion/how-handle-price-negotiations/" target="_blank" rel="noopener">Pricing discussions ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="minimum-day-rate" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Want to check your next quote?</h2>Bring your recent jobs, overheads and target earnings. We’ll help you test your rate.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
