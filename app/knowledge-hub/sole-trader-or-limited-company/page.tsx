import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../Planners";
import "../guide.css";
import "../tools.css";
export const metadata={
  "title": "Sole trader or limited company?",
  "description": "Work out what you need to take home each month before you compare business structures.",
  "alternates": {
    "canonical": "/knowledge-hub/sole-trader-or-limited-company"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Business basics</div>
<h1>Sole trader or<br /><em>limited company<i>?</i></em></h1>
<p>Start with the money you need at home. If the business makes £45,000 and you need £30,000 to live on, what else has to come out of the difference?</p><a className="btn" href="#try">Try the household planner &nbsp; ↓</a>
<small>3 min read</small></div>

<div className="sheet"><span className="pin">£2,500 a month</span>
<div className="tag">Your starting figures</div>
<div className="pair">Annual profit<b>£45,000</b></div>
<div className="chart"><span style={{width:"100%"}}></span></div>
<div className="pair">Household needs<b>£30,000</b></div>
<div className="chart"><span style={{width:"66.666%"}}></span></div>
<div className="foot">The £15,000 difference still has to cover tax and any extra business costs.</div></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£70,000</b><span>Annual sales</span></div>
<div><b>£25,000</b><span>Annual costs</span></div>
<div><b>£45,000</b><span>Profit before owner pay</span></div>
<div><b>£2,500</b><span>Monthly take-home target</span></div></div></div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#part1">Follow the money</a><a href="#part2">Compare both routes</a><a href="#try">Household planner</a><a href="#part3">Risk and control</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>Two people can each make £45,000 a year and have good reasons to choose different business structures. One needs nearly every pound to live on. The other wants to reinvest in equipment, take on a partner and tender for larger contracts.</p>
<h2 id="part1">Follow the money</h2>
<p>As a sole trader, you and your business are the same legal person. You generally pay Income Tax and National Insurance on taxable trading profits, even if you leave the money in the business account. Transferring cash to yourself does not reduce that profit.</p>
<p>A limited company owns its own money. It pays Corporation Tax on taxable profits. You need a proper basis for taking money out, such as salary, a dividend from available profits or repayment of a loan you made to the company. Each has different paperwork and tax consequences.</p>
<h2 id="part2">Put both options through the same test</h2>
<p>Suppose your business brings in £70,000 and spends £25,000 before paying you. Start each comparison at £45,000. If your household needs £2,500 a month after tax, set that £30,000 annual requirement alongside the cost of running each structure. Include payroll, pension contributions, accounts and any income from another job.</p>
<p>Avoid counting any expenses twice. Money left in a company belongs to the company. Then compare what stays available for investment. Comparing the Corporation Tax rate alone with your personal tax rate misses the cost of getting money into your hands.</p><Planner />
<h2 id="part3">Think about risk and control</h2>
<p>A company can limit personal exposure, but a personal guarantee on a van or premises can still put you on the hook. Check customer contracts, insurance, lending terms and who will own the business if someone joins you.</p>
<blockquote>Before you choose, write down next year’s likely profit, your monthly take-home requirement and the biggest commitment you expect to sign. Puma can model both routes using those same assumptions.</blockquote>
<details id="sources">
<summary>Further reading on GOV.UK</summary><a href="https://www.gov.uk/set-up-business" target="_blank" rel="noopener">Business structures ↗</a><a href="https://www.gov.uk/become-sole-trader/register-sole-trader" target="_blank" rel="noopener">Sole trader registration ↗</a><a href="https://www.gov.uk/running-a-limited-company/taking-money-out-of-a-limited-company" target="_blank" rel="noopener">Paying directors ↗</a></details>
<p className="note">Examples are illustrative. Check current rules and your circumstances before acting.</p><ReviewPanel slug="sole-trader-or-limited-company" /></article></div>

<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Which structure fits your plans?</h2>We can compare both options using your actual costs and take-home target.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>);
}