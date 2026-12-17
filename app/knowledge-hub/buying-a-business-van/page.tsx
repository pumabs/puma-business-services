import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../BusinessPlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "Buying a business van? Check the whole deal.",
  "description": "Compare a finance quote with the cash price and check how private use affects the decision.",
  "alternates": {
    "canonical": "/knowledge-hub/buying-a-business-van"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Vehicles</div>
<h1>Buying a business van<i>?</i> <em>Check the whole deal.</em>
</h1>
<p>A low monthly payment can hide a large final bill. Compare a finance offer with the cash price before you hand over a deposit.</p>
<a className="btn" href="#try">Check a van quote &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">19% example</span>
<div className="tag">Full deduction assumed</div>
<div className="pair">Cash price<b>£24,000</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">After tax saving<b>£19,440</b>
</div>
<div className="chart">
<span style={{width:"81%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">A possible £4,560 reduction in Corporation Tax still leaves £24,000 to fund upfront on a cash purchase.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£24,000</b>
<span>Purchase price</span>
</div>
<div>
<b>19%</b>
<span>Assumed tax rate</span>
</div>
<div>
<b>£4,560</b>
<span>Illustrative saving</span>
</div>
<div>
<b>£19,440</b>
<span>Cost after relief</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Vehicle and terms</a>
<a href="#part2">Cash and tax</a>
<a href="#try">Check a van quote</a>
<a href="#part3">Private use</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>The dealer has quoted £24,000 for a van and offered a low monthly payment. Before comparing it with your current vehicle, find out what you will own, how you will use it and how much cash will leave the business.</p>
<h2 id="part1">Check the vehicle and the agreement</h2>
<p>Start with the exact model, body type, seating and specification. The word “commercial” in an advert does not settle the tax treatment. A vehicle can be classified differently for VAT, capital allowances and employment benefits. Take particular care with double-cab pickups and converted vehicles.</p>
<p>Ask whether you are buying outright, using hire purchase or renting. A qualifying van purchase may attract Annual Investment Allowance where the business and expenditure qualify. A lease can have a different treatment. Confirm who owns the vehicle and when.</p>
<h2 id="part2">Separate the tax saving from the cash cost</h2>
<p>Suppose a company can deduct the full £24,000 in the period and the entire deduction saves Corporation Tax at 19%. That would reduce the bill by £4,560. On a cash purchase, the company still pays £24,000 upfront. The potential tax reduction leaves an effective cost of £19,440 under these assumptions. This illustration ignores VAT, finance and any later sale.</p>
<p>For a finance quote, add the deposit, every instalment, final payment and fees. Put insurance, fuel, repairs and likely resale value alongside the total. Compare the same ownership period and mileage for each option.</p>
<Planner index={2} />
<h2 id="part3">Who will drive it at weekends?</h2>
<p>For a company van, a restricted-use exemption can apply where the rules on business use and commuting are met and other private use is insignificant. Regular family trips could change the answer. Check any salary sacrifice arrangement separately. The van must be mainly available for business travel and the terms must restrict private use to commuting, with any other actual private use insignificant. A written restriction should reflect what actually happens.</p>
<blockquote>Before paying a deposit, send the specification, finance illustration and intended private-use pattern to your accountant. Ask for separate answers on VAT, profit deductions and benefits.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/expenses-and-benefits-company-vans/whats-exempt" target="_blank" rel="noopener">Van exemptions ↗</a>
<a href="https://www.gov.uk/capital-allowances/business-cars" target="_blank" rel="noopener">Vehicle classification ↗</a>
<a href="https://www.gov.uk/capital-allowances/annual-investment-allowance" target="_blank" rel="noopener">Investment allowance ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="buying-a-business-van" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Got a dealer quote?</h2>Send the full specification, payment schedule and details of who will use the van.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
