import ReviewPanel from "../ReviewPanel";
import Link from "next/link";
import { CashSlider } from "../Planners";
import "../guide.css";
import "../tools.css";
export const metadata={
  "title": "My business made a profit. Where did the cash go?",
  "description": "Follow the money from invoice to bank account. Try moving a payment to see what changes.",
  "alternates": {
    "canonical": "/knowledge-hub/profit-versus-cash"
  }
};
export default function Guide(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV pbsTool">
<div className="hero">
<div className="wrap evflex">
<div className="lead">
<div className="tag">
<Link href="/knowledge-hub">Knowledge Hub</Link> &nbsp; · &nbsp; Cash flow</div>
<h1>My business made<br />a profit. <em>Where did<br />the cash go<i>?</i></em></h1>
<p>You made £4,000 this month, but your bank balance fell by £500. Here’s how both can be true.</p><a className="btn" href="#try">Try the numbers &nbsp; ↓</a>
<small>3 min read</small></div>
<div className="report">
<div className="tag">One month · Two measures</div>
<div className="evflex">
<p>Profit</p><b>£4,000</b></div>
<div className="scale">
<div></div></div>
<div className="evflex">
<p>Bank movement</p><b><strong>−£500</strong></b></div>
<div className="scale loss">
<div></div></div><hr />
<small>£5,000 of invoices are still unpaid. You owe suppliers £2,000 and have repaid £1,500 of debt.</small></div></div></div>

<div className="band">
<div className="wrap bar">
<div><b>£12,000</b><span>Sales invoiced</span></div>
<div><b>£8,000</b><span>Expenses recorded</span></div>
<div><b>£7,000</b><span>Cash received</span></div>
<div><b>£7,500</b><span>Cash paid out</span></div></div></div>

<div className="wrap ev-body">
<aside>
<div>
<p className="tag">In this guide</p><a href="#month">Rebuild the month</a><a href="#try">Try the numbers</a><a href="#pressure">Find the pressure point</a><a href="#forecast">Forecast 13 weeks</a><a href="#sources">Further reading</a></div></aside>
<article>
<p>You’ve had a good month. Your accounts show £4,000 profit, yet the bank balance has fallen by £500. Before questioning the accounts, follow the timing of the money.</p>
<h2 id="month">Rebuild the month from the bank statement</h2>
<p>Imagine you invoice £12,000 for completed work and record £8,000 of expenses. This example uses accrual accounting. It records sales when earned and costs when incurred. If you use the cash basis for tax, you generally record income when paid and expenses when you pay them. Assume no opening debts from customers or to suppliers and no other cash movements. For simplicity, leave VAT and tax out of the example.</p>
<p>Customers pay £7,000 this month. You pay £6,000 of the expenses and repay £1,500 of loan principal. The bank receives £7,000 and pays out £7,500. That explains the £500 fall.</p>
<p>The remaining £5,000 of sales is still owed to you. You still owe suppliers £2,000. The loan repayment reduces a debt without appearing as a £1,500 expense in the profit figure. Loan interest is a separate cost.</p><CashSlider />
<h2 id="pressure">Find the pressure point</h2>
<p>If your supplier wants paying on Friday but your customer pays in three weeks, a profitable job can still leave you short for payroll. Check whether the customer has received the invoice, approved the work and scheduled payment. A missing purchase order can matter more than the date printed on the invoice.</p>
<h2 id="forecast">Look ahead for thirteen weeks</h2>
<p>Start with today’s available bank balance. Put expected receipts and payments into weekly columns using realistic dates. Include wages, tax, finance repayments, annual insurance and owner withdrawals. Carry each closing balance into the next week.</p>
<p>Move your biggest receipt back a fortnight. Find the first week where the balance drops below what you need. That is your window to agree stage payments, chase overdue work or discuss terms with a supplier.</p>
<blockquote>Try the exercise with your three largest unpaid invoices. If the bank balance still refuses to make sense, bring the aged receivables, payables and bank statement to your next accounts review.</blockquote>
<details id="sources">
<summary>Further reading</summary><a href="https://www.british-business-bank.co.uk/businesses/business-guidance/guidance-articles/finance/how-to-create-a-cash-flow-forecast-in-4-steps" target="_blank" rel="noopener">British Business Bank · Cash forecasting ↗</a><a href="https://www.gov.uk/simpler-income-tax-cash-basis">HMRC · Cash basis ↗</a></details>
<p className="note">Illustrative example only. Figures exclude VAT, tax and any balances brought forward.</p><ReviewPanel slug="profit-versus-cash" /></article></div>

<div className="band">
<div className="wrap evflex contact">
<div>
<h2>Want to see next month’s cash position?</h2>We can help you build a cash flow forecast around your payment dates.</div>
<Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div>
</div>);
}