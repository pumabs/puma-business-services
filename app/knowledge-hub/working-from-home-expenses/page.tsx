import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../GuidePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
export const metadata={
  "title": "Working from home in 2026/27. What can you claim?",
  "description": "Compare the rules for sole traders, employees and directors. Try a month-by-month calculation.",
  "alternates": {
    "canonical": "/knowledge-hub/working-from-home-expenses"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Expenses</div>
<h1>Working from home <em>in 2026/27<i>?</i>
</em>
</h1>
<p>A sole trader and an employee can work at the same kitchen table and follow different tax rules. See which costs to record and who can claim.</p>
<a className="btn" href="#try">Check your hours &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">2026/27</span>
<div className="tag">Sole trader example</div>
<div className="pair">8 × £18<b>£144</b>
</div>
<div className="chart">
<span style={{width:"78.26%"}}>
</span>
</div>
<div className="pair">4 × £10<b>£40</b>
</div>
<div className="chart">
<span style={{width:"21.74%"}}>
</span>
</div>
<div className="foot">Together that’s £184 off taxable profit. The tax saving depends on your circumstances.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>Under 25 hrs</b>
<span>£0 per month</span>
</div>
<div>
<b>25–50 hrs</b>
<span>£10 per month</span>
</div>
<div>
<b>51–100 hrs</b>
<span>£18 per month</span>
</div>
<div>
<b>101+ hrs</b>
<span>£26 per month</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Sole traders</a>
<a href="#part2">A changing year</a>
<a href="#try">Check your hours</a>
<a href="#part3">Employees and directors</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>You use the kitchen table for quotes twice a week. Your neighbour runs a business from a spare bedroom. A third person works remotely for an employer. The starting question for each is who is doing the work and who pays the bills.</p>
<h2 id="part1">If you are a sole trader</h2>
<p>You can normally calculate a reasonable business share of eligible household costs. Consider the space used, time spent working and why the cost relates to the business. Keep the bills and a note explaining the calculation.</p>
<p>Eligible sole traders can instead use simplified expenses for the running costs of working from home. For a month with 25 to 50 business hours at home the flat rate is £10. For 51 to 100 hours it is £18, rising to £26 for 101 or more. Record actual hours for each month and avoid rounding up to qualify. Below 25 hours there is no flat-rate amount for that month.</p>
<h2 id="part2">Work through a changing year</h2>
<p>Imagine eight months at 60 hours and four quieter months at 30 hours. That gives eight lots of £18 and four lots of £10, a £184 deduction. It reduces profit rather than paying £184 into your bank. Keep a monthly record and compare the result with the actual-cost approach. Telephone and internet business use can be considered separately under the simplified method.</p>
<Planner index={1} />
<h2 id="part3">If you are an employee or company director</h2>
<p>From 6 April 2026 employees can no longer claim personal tax relief on unreimbursed additional homeworking household costs. An employer can still reimburse eligible additional costs where the qualifying homeworking arrangements are in place. For qualifying arrangements, HMRC accepts £6 a week, or £26 per month for monthly paid employees, without evidence of the precise extra cost.</p>
<p>Occasional work taken home does not establish a regular homeworking arrangement. A limited company cannot simply copy the sole-trader table. Document the regular arrangement and how the payment was calculated before reimbursing a director.</p>
<blockquote>Gather one month’s bills and a realistic log of homeworking hours. Check which route applies before putting a recurring entry into your bookkeeping software.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/simpler-income-tax-simplified-expenses/working-from-home" target="_blank" rel="noopener">Homeworking rates ↗</a>
<a href="https://www.gov.uk/government/publications/employer-bulletin-april-2026/april-2026-issue-of-the-employer-bulletin" target="_blank" rel="noopener">April 2026 changes ↗</a>
<a href="https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim01476" target="_blank" rel="noopener">Employer payments ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/hmrc-internal-manuals/business-income-manual/bim75010">Simplified expenses rules ↗</a>
<a href="https://www.gov.uk/tax-relief-for-employees/working-at-home">Employee relief ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="working-from-home-expenses" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Which method suits your business?</h2>Bring your household bills and a month of working hours so we can compare the options.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
