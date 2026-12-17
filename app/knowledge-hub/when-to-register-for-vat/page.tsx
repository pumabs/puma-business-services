import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../PracticePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "When must you register for VAT?",
  "description": "Test your rolling sales and the next 30 days separately, then check what VAT could mean for a fixed quote.",
  "alternates": {
    "canonical": "/knowledge-hub/when-to-register-for-vat"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; VAT</div>
<h1>When must you <em>register for VAT<i>?</i>
</em>
</h1>
<p>Your year end is in March, but September could be the month that matters. Check both the rolling total and the next 30 days.</p>
<a className="btn" href="#try">Check both tests &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">September</span>
<div className="tag">Rolling 12 months</div>
<div className="pair">New total<b>£92,000</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Threshold<b>£90,000</b>
</div>
<div className="chart">
<span style={{width:"97.826%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">£2,000 over the threshold after the oldest month drops out.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£87,000</b>
<span>Year to August</span>
</div>
<div>
<b>−£6,000</b>
<span>Old September</span>
</div>
<div>
<b>+£11,000</b>
<span>New September</span>
</div>
<div>
<b>£92,000</b>
<span>Year to September</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Rolling turnover</a>
<a href="#part2">Next 30 days</a>
<a href="#try">Check both tests</a>
<a href="#part3">Fixed prices</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Your accounts year ends in March. It is now September and business has picked up. Can you wait until the year end to think about VAT? Check the rolling total each month and look ahead whenever you expect a spike in sales. Either test can require registration before March.</p>
<h2 id="part1">Look back at the last twelve months</h2>
<p>For a UK-established business under the usual rules, the registration threshold is £90,000 of VAT-taxable turnover. Check the previous twelve months at the end of each month. Include standard-rated, reduced-rated and zero-rated sales. Exempt and outside-the-scope sales are generally excluded.</p>
<p>Suppose the total for the year to August was £87,000. In September you add £11,000 of taxable sales and drop the previous September’s £6,000. The new total is £92,000.</p>
<p>Assuming the forward test below did not apply earlier, if September was the first month you exceeded the threshold, you would normally need to notify HMRC by 30 October. Registration would normally take effect on 1 November.</p>
<h2 id="part2">Look forward when a large order arrives</h2>
<p>There is also a test for expected taxable turnover in the next 30 days alone. Imagine that on 10 May you have reasonable grounds to expect you will make £95,000 of taxable supplies within those 30 days. Under this test registration normally starts on 10 May, and you must apply by the end of the 30-day period. Check when supplies will actually take place.</p>
<Planner index={0} />
<h2 id="part3">Revisit existing quotes</h2>
<p>Once registered, if a £1,200 VAT-inclusive price must stay fixed and the supply is standard-rated at 20%, the VAT element is £200. That leaves £1,000 before your costs. Check contract wording and whether customers can recover VAT before agreeing future prices.</p>
<blockquote>Keep a rolling twelve-month total beside your sales report. Flag unusually large orders as soon as they become likely, particularly where a fixed consumer price has already been agreed.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/register-for-vat" target="_blank" rel="noopener">Registration tests ↗</a>
<a href="https://www.gov.uk/vat-rates" target="_blank" rel="noopener">VAT rates ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check current rules and your own circumstances before acting.</p>
<ReviewPanel slug="when-to-register-for-vat" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Close to the VAT threshold?</h2>Bring your monthly sales and upcoming orders. We’ll help you check the timing.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
