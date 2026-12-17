import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { Planner } from "../PracticePlanner";
import "../guide.css";
import "../tools.css";
import "../business.css";
import "../planner.css";
import "../checks.css";
export const metadata={
  "title": "What should you expect from your accountant?",
  "description": "Compare two annual quotes including payroll and software, then check who handles each deadline.",
  "alternates": {
    "canonical": "/knowledge-hub/choosing-an-accountant"
  }
};
export default function Guide(){return <div id="main-content" tabIndex={-1} className="pumaEV pbsTool businessGuide newPlanner">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Choosing support</div>
<h1>What should you expect <em>from your accountant<i>?</i>
</em>
</h1>
<p>One quote is £70 a month cheaper. Add payroll and software and the more expensive quote could cost less over the year.</p>
<a className="btn" href="#try">Compare two quotes &nbsp; ↓</a>
<small>3 min read</small>
</div>
<div className="sheet">
<span className="pin">Like for like</span>
<div className="tag">Full annual cost</div>
<div className="pair">Quote A with extras<b>£2,700</b>
</div>
<div className="chart">
<span style={{width:"100%"}}>
</span>
</div>
<div className="pair">Quote B inclusive<b>£2,640</b>
</div>
<div className="chart">
<span style={{width:"97.778%"}}>
</span>
<i style={{flex:"1"}}>
</i>
</div>
<div className="foot">Quote B saves £60 a year if both firms cover the same work.</div>
</div>
</div>
</div>
<div className="band">
<div className="wrap bar">
<div>
<b>£840</b>
<span>Base fee gap</span>
</div>
<div>
<b>£600</b>
<span>Annual payroll</span>
</div>
<div>
<b>£300</b>
<span>Annual software</span>
</div>
<div>
<b>£60</b>
<span>Saving with B</span>
</div>
</div>
</div>
<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p>
<a href="#part1">Annual cost</a>
<a href="#try">Compare two quotes</a>
<a href="#part2">Deadlines</a>
<a href="#part3">Credentials</a>
<a href="#sources">Further reading</a>
</div>
</aside>
<article>
<p>Two accountants quote £150 and £220 a month. Before choosing, ask both what happens when your bookkeeping falls behind, you hire someone or you need to know how much cash you can take out.</p>
<h2 id="part1">Compare the work behind the price</h2>
<p>A £70 monthly difference is £840 a year. If the lower quote excludes £600 of payroll work and £300 of software that the higher quote includes, the apparent saving disappears. That makes the first quote £2,700 a year against £2,640 for the second. Compare annual totals on the same VAT basis.</p>
<p>Ask each firm to set out who does the bookkeeping, which returns are included, whether directors’ personal returns are separate and when extra fees start. Confirm what happens to historical work when you join halfway through a year.</p>
<Planner index={2} />
<h2 id="part2">Ask what you will see before a deadline</h2>
<p>Imagine your VAT return is due in three weeks and two supplier invoices are missing. Who requests them? When will you see the draft return? Who approves the figures, and who actually makes the payment?</p>
<p>A useful engagement letter should make those responsibilities clear. Agree how records will be shared, who answers day-to-day questions and what turnaround is realistic during busy periods.</p>
<h2 id="part3">Check the person behind the advice</h2>
<p>Ask which professional body supervises or regulates the relevant work and how to verify membership or licensing. Ask about insurance, complaints and who covers absences. Use HMRC’s proper agent authorisation process. Keep your own sign-in details private.</p>
<p>You can delegate preparation, but you still need to review what is submitted on your behalf. Ask how the accountant will explain a figure you do not recognise.</p>
<blockquote>Bring one question from your own business to the first meeting. At Puma, we suggest starting with a decision you need to make in the next three months. The answer will tell you more than a list of services.</blockquote>
<details id="sources">
<summary>Further reading</summary>
<a href="https://www.gov.uk/guidance/how-to-choose-a-tax-agent" target="_blank" rel="noopener">Choosing a tax agent ↗</a>
</details>
<p className="note">General UK guidance. Examples are illustrative. Check current rules and your own circumstances before acting.</p>
<ReviewPanel slug="choosing-an-accountant" />
</article>
</div>
<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Want a clear scope of work?</h2>Tell us what you handle yourself and where you need support. We’ll explain what’s included.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link>
</div>
</div></div>}
