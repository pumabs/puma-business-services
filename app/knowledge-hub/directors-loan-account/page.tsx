import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../GuidePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
export const metadata={
  "title": "Your director’s loan account. Who owes whom?",
  "description": "Track a company bill paid personally and two withdrawals to see when a repayment becomes a loan.",
  "alternates": {
    "canonical": "/knowledge-hub/directors-loan-account"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Limited companies</div>
<h1>Your director’s loan account.<br/>
<em>Who owes whom<i>?</i>
</em>
</h1>
<p>You take £2,000 from your company. Have you borrowed money or simply taken back part of what the company owes you?</p>
<a className="btn" href="#try">Check the balance &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">Worked example</span>
<div className="tag">The running balance</div>
<div className="pair">Company owes you<b>£1,400</b>
</div>
<div className="pivot">↓ &nbsp; Withdraw another £2,000</div>
<div className="pair">You owe the company<b className="debit">£600</b>
</div>
<div className="foot">One further £2,000 withdrawal changes who owes whom.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£3,000</b>
<span>Money lent to company</span>
</div>
<div>
<b>£400</b>
<span>Company bill paid personally</span>
</div>
<div>
<b>£4,000</b>
<span>Total taken back</span>
</div>
<div>
<b>£600</b>
<span>Director owes company</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">The running balance</a>
<a href="#try">Check the balance</a>
<a href="#part2">Two tax questions</a>
<a href="#part3">Evidence to keep</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>You transfer £2,000 from the company to your personal account. Whether that is a repayment or a new debt depends on the balance immediately before the transfer and what the payment was for.</p>
<h2 id="part1">Start with the direction of the balance</h2>
<p>Imagine you lent the company £3,000 when it started. Later, you paid a £400 company bill from your own account. If both are recorded correctly and there are no other entries, the company owes you £3,400.</p>
<p>You take £2,000 back. The company still owes you £1,400. Now imagine taking a further £2,000 with no salary, dividend or expense claim behind it. The account swings the other way. You owe the company £600.</p>
<Planner index={3} />
<h2 id="part2">Keep two tax questions separate</h2>
<p>For a shareholder-director of a typical owner-managed close company, an outstanding loan can trigger a company tax charge if it remains unpaid nine months after the accounting period ends. A 31 March year end therefore deserves a review well before 31 December. An outstanding balance at the period end can still need reporting on CT600A even if repaid within nine months. Temporary repayments followed by fresh borrowing can be caught by special rules.</p>
<p>Separately, if relevant loans exceed £10,000 at any point in the tax year and interest is below HMRC’s official rate, a taxable employment benefit can arise. The £10,000 exemption for small beneficial loans does not remove a separate company tax charge. Check the combined balance of relevant loans throughout the year. A small closing balance alone does not settle either question.</p>
<h2 id="part3">Give each movement a reason</h2>
<p>Review personal card purchases, business costs paid privately, cash withdrawals and genuine repayments. Match payroll entries to payslips. Check dividends against available profits, approval records and vouchers. A bank transfer labelled “dividend” does not create the necessary paperwork.</p>
<blockquote>Ask for a running balance with the words “company owes director” or “director owes company” at the top. Check the highest amount owed as well as the year-end figure.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/directors-loans/you-owe-your-company-money" target="_blank" rel="noopener">Director loans ↗</a>
<a href="https://www.gov.uk/running-a-limited-company/taking-money-out-of-a-limited-company" target="_blank" rel="noopener">Paying directors ↗</a>
<a target="_blank" rel="noopener" href="https://www.gov.uk/expenses-and-benefits-loans-provided-to-employees/whats-exempt">Loan exemptions ↗</a>
<a href="https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim26140">Small loans ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check the rules and your own circumstances before acting.</p>
<ReviewPanel slug="directors-loan-account" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Unsure who owes whom?</h2>Bring your loan ledger, statements and receipts so we can trace the balance together.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
