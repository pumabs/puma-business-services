import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../GuidePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
export const metadata={
  "title": "Making Tax Digital. Will you need to join in April 2027?",
  "description": "Combine your sole trade and property income to check the April 2027 threshold.",
  "alternates": {
    "canonical": "/knowledge-hub/making-tax-digital-april-2027"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Digital records</div>
<h1>Making Tax Digital.<br/>
<em>Will you need to join in April 2027<i>?</i>
</em>
</h1>
<p>A trade brings in £24,000. A property brings in £9,000. Neither exceeds £30,000 on its own, but HMRC generally looks at the combined figure.</p>
<a className="btn" href="#try">Check the threshold &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">6 April 2027</span>
<div className="tag">2025/26 qualifying income</div>
<div className="pair">Combined income<b>£33,000</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Threshold<b>£30,000</b>
</div>
<div className="chart">
<span style={{width:"90.909%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">£3,000 over the threshold before deducting business expenses.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£24,000</b>
<span>Sole trader turnover</span>
</div>
<div>
<b>£9,000</b>
<span>Gross property share</span>
</div>
<div>
<b>£33,000</b>
<span>Combined income</span>
</div>
<div>
<b>£3,000</b>
<span>Above the threshold</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Which return?</a>
<a href="#part2">Start dates</a>
<a href="#try">Check the threshold</a>
<a href="#part3">A software trial</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Suppose you run a small cleaning business and rent out a property. Your business brings in £24,000 and your share of gross rent is £9,000. Neither figure exceeds £30,000. Together they could bring you into Making Tax Digital for Income Tax.</p>
<h2 id="part1">Look at the right return</h2>
<p>For the April 2027 intake, check your 2025/26 Self Assessment return. HMRC generally combines gross income from sole-trader activities and property before expenses. In this example, qualifying income is £33,000. Special rules can apply to jointly owned property and part-year trading. Spending £8,000 on cleaning supplies and travel would not bring it below the threshold.</p>
<p>Employment salary and dividends do not count towards this test. Turnover earned by your limited company is separate, but personal rental income can still bring you in.</p>
<h2 id="part2">Check which start date applies</h2>
<p>The initial group, with qualifying income over £50,000 in 2024/25, came in from 6 April 2026. The next threshold is over £30,000 in 2025/26 for 6 April 2027. HMRC lists a further stage above £20,000 in 2026/27 from 6 April 2028. If you already have to use the service, a single year of lower income does not automatically end that obligation. Check whether an exemption or deferral applies to you.</p>
<Planner index={2} />
<h2 id="part3">Give the software a trial month</h2>
<p>Choose compatible software, agree who will sign you up and decide who records income and costs. Enter one month of invoices, rent and expenses, then compare the totals with your bank and any letting statements.</p>
<p>Quarterly updates report activity. They do not replace the final tax return or automatically make Income Tax payable every quarter. Working with an accountant still leaves an important question for you. Who will send the missing receipts before each update?</p>
<blockquote>Find the business turnover and property income figures on your return today. If the total is close to the threshold, ask Puma to check the calculation before buying software.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/guidance/sign-up-for-making-tax-digital-for-income-tax" target="_blank" rel="noopener">MTD sign-up ↗</a>
<a href="https://www.gov.uk/guidance/find-out-if-you-can-get-an-exemption-from-making-tax-digital-for-income-tax" target="_blank" rel="noopener">Exemptions ↗</a>
<a href="https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-income-tax-for-the-first-time" target="_blank" rel="noopener">Getting started ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/guidance/work-out-your-qualifying-income-for-making-tax-digital-for-income-tax">Qualifying income ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax">Start dates ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="making-tax-digital-april-2027" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Need help getting ready?</h2>Bring your return and property statements. We can check your start date and software options.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
