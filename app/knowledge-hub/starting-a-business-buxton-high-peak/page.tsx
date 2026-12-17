import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../PracticePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "Starting a business in Buxton and the High Peak",
  "description": "See how many sales you need in a quiet month and find local start-up support.",
  "alternates": {
    "canonical": "/knowledge-hub/starting-a-business-buxton-high-peak"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; High Peak</div>
<h1>Starting a business <em>in Buxton and the High Peak<i>.</i>
</em>
</h1>
<p>Would a quiet Tuesday in February pay the bills? Test a slower month before committing to rent, equipment or a new venture.</p>
<a className="btn" href="#try">Plan a quiet month &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">Seasonal sales</span>
<div className="tag">Monthly sales volume</div>
<div className="pair">Income target<b>100 sales</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Quiet month<b>60 sales</b>
</div>
<div className="chart">
<span style={{width:"60%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">At £30 per sale after direct costs, those 40 missing sales leave a £1,200 shortfall.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£50</b>
<span>Selling price</span>
</div>
<div>
<b>£20</b>
<span>Direct costs</span>
</div>
<div>
<b>£30</b>
<span>Left per sale</span>
</div>
<div>
<b>40</b>
<span>Sales to break even</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Quiet months</a>
<a href="#try">Plan a quiet month</a>
<a href="#part2">Local support</a>
<a href="#part3">First sale</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Before signing a lease or spending the savings on equipment, try planning a quiet Tuesday in February. If you rely on visitors, outdoor work or seasonal events, a busy summer weekend can give a misleading picture of what the business can afford.</p>
<h2 id="part1">Price a normal month and a quiet one</h2>
<p>Imagine a small business with £1,200 of monthly fixed costs. Each £50 sale costs £20 in materials, packaging and other direct costs. That leaves £30 towards overheads, so you need 40 sales a month just to cover those fixed costs.</p>
<p>To generate another £1,800 for your own income before personal tax, the target rises to 100 sales. If a quieter month brings only 60, you have £600 left after the fixed costs. That leaves a £1,200 gap against the income target. Decide how much cash you need to carry between seasons.</p>
<Planner index={3} />
<h2 id="part2">Ask local questions before committing</h2>
<p>High Peak Borough Council lists business support and the Start & Sustain service. Check current availability, eligibility and appointment dates. If you need premises, ask about permitted use, business rates and any licences for your activity before signing. Ask a landlord what the rent leaves out.</p>
<p>For mobile work, include travel between jobs, parking and time lost to poor weather. Map a full day’s visits and compare the paid hours with the hours away from home.</p>
<h2 id="part3">Give the first sale a paper trail</h2>
<p>Decide whether to trade personally or through a company. Check your registration obligations, arrange appropriate insurance and choose how you will invoice customers. Record early costs and keep the receipts even before your first sale.</p>
<blockquote>Bring a monthly cost list, one real supplier quote and your expected weekly sales to a planning meeting. Puma can help turn those figures into a first-year cash forecast for your High Peak business.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.highpeak.gov.uk/article/8752/Start--Sustain-Business-Start-up-Support-Service" target="_blank" rel="noopener">Start & Sustain ↗</a>
<a href="https://www.highpeak.gov.uk/article/230/Business-support-and-advice" target="_blank" rel="noopener">High Peak support ↗</a>
<a href="https://www.gov.uk/become-sole-trader/register-sole-trader" target="_blank" rel="noopener">Sole trader registration ↗</a>
<a href="https://www.gov.uk/set-up-business" target="_blank" rel="noopener">Business structures ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check current rules and your own circumstances before acting.</p>
<ReviewPanel slug="starting-a-business-buxton-high-peak" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Starting up in the High Peak?</h2>Bring a supplier quote and your monthly costs. We’ll help you build a first-year forecast.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
