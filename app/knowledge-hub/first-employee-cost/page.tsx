import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../BusinessPlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "What does a £2,000 monthly salary cost an employer?",
  "description": "Budget for employer National Insurance, pension contributions and the sales needed to cover a hire.",
  "alternates": {
    "canonical": "/knowledge-hub/first-employee-cost"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Employing staff</div>
<h1>What does a £2,000 salary <em>really cost each month<i>?</i>
</em>
</h1>
<p>The salary is only the first line of your hiring budget. See what National Insurance and a pension add, then check the sales needed to cover it.</p>
<a className="btn" href="#try">Plan your first hire &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">2026/27</span>
<div className="tag">Monthly payroll budget</div>
<div className="pair">Employer cost<b>£2,281.85</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Gross salary<b>£2,000</b>
</div>
<div className="chart">
<span style={{width:"87.65%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">Allow another £281.85 each month before recruitment, equipment and cover.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£2,000</b>
<span>Gross salary</span>
</div>
<div>
<b>£237.45</b>
<span>Employer NI</span>
</div>
<div>
<b>£44.40</b>
<span>Employer pension</span>
</div>
<div>
<b>£2,281.85</b>
<span>Monthly cost</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Payroll costs</a>
<a href="#part2">Other costs</a>
<a href="#try">Plan your first hire</a>
<a href="#part3">Sales target</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>If the first employee you hire earns £2,000 a month, setting a payroll budget of £2,000 leaves very little room for employer costs. Here is a starting budget for a monthly paid employee working 35 hours a week in 2026/27.</p>
<h2 id="part1">Build the monthly cost</h2>
<p>Assume standard category A National Insurance, a full monthly pay period, no special relief and no Employment Allowance offset. Employer National Insurance at 15% on earnings above the £417 monthly threshold comes to £237.45.</p>
<p>Assume the employee is enrolled in a qualifying pension scheme using the standard qualifying earnings band. On £2,000 of pensionable monthly pay, a 3% employer contribution above the £520 lower limit comes to £44.40. The monthly band stops at £4,189. Check your scheme’s own rules.</p>
<p>Add those to £2,000 and the initial monthly budget becomes £2,281.85. Employee PAYE and employee National Insurance come out of gross pay. Adding both again would overstate the employer’s cost.</p>
<h2 id="part2">Look beyond the payslip</h2>
<p>Check minimum wage first. At £24,000 a year, 35 hours a week works out at about £13.19 an hour over 52 weeks. At 37.5 hours it falls to £12.31, below the £12.71 rate for most workers aged 21 and over from April 2026. This is a rough hourly comparison. Check actual hours, deductions and the applicable pay rules.</p>
<p>List the laptop, software, training, insurance and recruitment costs. A monthly salary already covers paid annual leave. Allow separately for cover you will need to buy, or billable time you will lose, while the employee is away.</p>
<p>If you qualify for Employment Allowance, the immediate employer National Insurance bill may be lower. Check your eligibility and how much allowance is still available before reducing the budget.</p>
<Planner index={0} />
<h2 id="part3">Can the work support the hire?</h2>
<p>Suppose each extra £100 in sales leaves £60 after materials and other variable costs. You would need at least £3,803.09 of extra monthly sales to cover £2,281.85 at that margin. A support role might instead free you to deliver more paid work.</p>
<blockquote>Estimate the extra hours you can realistically sell and when customers will pay. Compare that cash with the first three payroll dates before committing to a start date.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027" target="_blank" rel="noopener">Employer rates ↗</a>
<a href="https://www.thepensionsregulator.gov.uk/en/employers/new-employers/im-an-employer-who-has-to-provide-a-pension/choose-a-pension-scheme/understanding-your-costs/making-contributions-to-your-pension-scheme" target="_blank" rel="noopener">Pension contributions ↗</a>
<a href="https://www.gov.uk/government/publications/employment-allowance-more-detailed-guidance/single-director-companies-and-employment-allowance-further-employer-guidance" target="_blank" rel="noopener">Employment Allowance ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/national-minimum-wage-rates">Minimum wage rates ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/am-i-getting-minimum-wage">Check minimum wage ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="first-employee-cost" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Thinking about hiring?</h2>Bring the proposed pay, hours and start date. We’ll help you build a payroll budget.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
