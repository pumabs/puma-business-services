import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../BusinessPlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "Why can £1,000 more profit mean £265 more tax?",
  "description": "See how marginal relief changes your Corporation Tax bill as profits grow.",
  "alternates": {
    "canonical": "/knowledge-hub/corporation-tax-marginal-relief"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Corporation Tax</div>
<h1>Why can £1,000 more profit <em>mean £265 more tax<i>?</i>
</em>
</h1>
<p>Your average tax rate tells you what happened across the year. For the next job, it helps to know how much of the extra profit you’ll keep.</p>
<a className="btn" href="#try">Compare two profits &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">Marginal relief</span>
<div className="tag">An extra £1,000 of profit</div>
<div className="pair">Extra taxable profit<b>£1,000</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Left after tax<b>£735</b>
</div>
<div className="chart">
<span style={{width:"73.5%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">The tax bill rises by £265 as the company earns more and its relief falls.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£100,000</b>
<span>Starting profit</span>
</div>
<div>
<b>£22,750</b>
<span>Starting tax bill</span>
</div>
<div>
<b>22.75%</b>
<span>Average rate</span>
</div>
<div>
<b>26.5%</b>
<span>Rate on next £1,000</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Annual tax bill</a>
<a href="#part2">Next £1,000</a>
<a href="#try">Compare two profits</a>
<a href="#part3">Exceptions</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Your company makes £100,000 of taxable profit. A friend says small companies pay 19%. Another says the main rate is 25%. Your own calculation comes out at £22,750. Which figure should you use when pricing the next job?</p>
<h2 id="part1">Work out the tax on the year</h2>
<p>Take a UK trading company with a full 12-month accounting period, no associated companies and no relevant distributions received. Assume it qualifies for the small profits rate and marginal relief where applicable.</p>
<p>Under the current rules the small profits rate is 19% up to £50,000. The main rate is 25% at £250,000 and above. Between those figures, marginal relief reduces the amount calculated at the main rate.</p>
<p>At £100,000, start with £25,000. The gap to the upper limit is £150,000. In this straightforward example, multiplying that gap by 3/200 gives £2,250 of relief. The bill is £22,750, an average of 22.75%.</p>
<h2 id="part2">Now add another £1,000</h2>
<p>At £101,000, the main-rate calculation rises to £25,250. The relief falls to £2,235. That produces a £23,015 bill. The extra £265 is 26.5% of the additional £1,000. Only the increase has been measured at that rate.</p>
<Planner index={1} />
<h2 id="part3">When the shortcut breaks down</h2>
<p>The limits reduce for short accounting periods and are normally divided between associated companies. Certain distributions can also affect the calculation. Two companies under common control can therefore reach the marginal band sooner than their owners expect.</p>
<blockquote>When setting cash aside, ask for the estimated tax on the year and the tax on your next block of profit. Use taxable profit after adjustments, rather than turnover or the bank balance.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/guidance/corporation-tax-marginal-relief" target="_blank" rel="noopener">Marginal relief ↗</a>
<a href="https://www.gov.uk/government/publications/rates-and-allowances-corporation-tax/rates-and-allowances-corporation-tax" target="_blank" rel="noopener">Tax rates and fraction ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="corporation-tax-marginal-relief" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Planning your next job?</h2>Bring your forecast profit and details of any other companies you control.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
