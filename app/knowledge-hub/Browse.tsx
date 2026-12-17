"use client";
import {useState} from "react";
import Link from "next/link";
import Image from "next/image";
const guides=[
  {
    "topic": "Business basics",
    "title": "Sole trader or limited company?",
    "description": "Work out what you need to take home each month before you compare business structures.",
    "tool": "Household planner",
    "slug": "sole-trader-or-limited-company",
    "image": "sole-trader-or-limited-company"
  },
  {
    "topic": "Personal tax",
    "title": "How much should I put aside for my first tax bill?",
    "description": "See why a £4,000 bill can mean £6,000 due in January, then plan your savings.",
    "tool": "Savings calculator",
    "slug": "saving-for-self-assessment",
    "image": "saving-for-self-assessment"
  },
  {
    "topic": "Cash flow",
    "title": "My business made a profit. Where did the cash go?",
    "description": "Follow the money from invoice to bank account. Try moving a payment to see what changes.",
    "tool": "Cash flow simulator",
    "slug": "profit-versus-cash",
    "image": "profit-versus-cash"
  },
  {
    "topic": "Vehicles",
    "title": "Is an electric company car worth it in 2027?",
    "description": "Compare what a petrol car and an EV could cost you and your company in tax.",
    "tool": "Company car calculator",
    "slug": "electric-company-car-2027",
    "image": "puma-electric-car"
  },
  {
    "topic": "Construction",
    "title": "CIS explained. Why did a £1,000 invoice bring in £840?",
    "description": "Check the deduction on a subcontractor payment and match it to your invoice and statement.",
    "tool": "CIS payment checker",
    "slug": "cis-deductions-for-subcontractors",
    "image": "cis-deductions-for-subcontractors"
  },
  {
    "topic": "Limited companies",
    "title": "Which expenses can my limited company claim?",
    "description": "Check the business purpose of a purchase and estimate its cost after Corporation Tax relief.",
    "tool": "Expense calculator",
    "slug": "limited-company-director-expenses",
    "image": "limited-company-director-expenses"
  },
  {
    "topic": "Deadlines",
    "title": "Your 2027 tax diary for a small business",
    "description": "Filter key dates for your company, personal tax and payroll. See which payments need an early start.",
    "tool": "Interactive tax diary",
    "slug": "small-business-tax-dates-2027",
    "image": "small-business-tax-dates-2027"
  },
  {
    "topic": "Limited companies",
    "title": "Salary or dividends in 2027/28?",
    "description": "Estimate the personal tax on a dividend and see what to include when comparing it with salary.",
    "tool": "Dividend estimator",
    "slug": "salary-dividends-2027-28",
    "image": "salary-dividends-2027-28"
  },
  {
    "slug": "minimum-day-rate",
    "topic": "Business basics",
    "title": "What should a tradesperson charge for a day’s work?",
    "description": "Allow for quoting, travel and overheads, then see how your target margin changes the price.",
    "tool": "Day rate planner",
    "image": "minimum-day-rate"
  },
  {
    "slug": "working-from-home-expenses",
    "topic": "Business basics",
    "title": "Working from home in 2026/27. What can you claim?",
    "description": "Compare the rules for sole traders, employees and directors. Try a month-by-month calculation.",
    "tool": "Homeworking calculator",
    "image": "working-from-home-expenses"
  },
  {
    "slug": "making-tax-digital-april-2027",
    "topic": "Personal tax",
    "title": "Making Tax Digital. Will you need to join in April 2027?",
    "description": "Combine your sole trade and property income to check the April 2027 threshold.",
    "tool": "MTD threshold checker",
    "image": "making-tax-digital-april-2027"
  },
  {
    "slug": "directors-loan-account",
    "topic": "Limited companies",
    "title": "Your director’s loan account. Who owes whom?",
    "description": "Track a company bill paid personally and two withdrawals to see when a repayment becomes a loan.",
    "tool": "Director’s loan tracker",
    "image": "directors-loan-account"
  },
  {
    "slug": "first-employee-cost",
    "topic": "Employing staff",
    "title": "What does a £2,000 monthly salary cost an employer?",
    "description": "Budget for employer National Insurance, pension contributions and the sales needed to cover a hire.",
    "tool": "Hiring budget calculator",
    "image": "first-employee-cost"
  },
  {
    "slug": "corporation-tax-marginal-relief",
    "topic": "Limited companies",
    "title": "Why can £1,000 more profit mean £265 more tax?",
    "description": "See how marginal relief changes your Corporation Tax bill as profits grow.",
    "tool": "Marginal relief calculator",
    "image": "corporation-tax-marginal-relief"
  },
  {
    "slug": "buying-a-business-van",
    "topic": "Vehicles",
    "title": "Buying a business van? Check the whole deal.",
    "description": "Compare a finance quote with the cash price and check how private use affects the decision.",
    "tool": "Van finance comparison",
    "image": "buying-a-business-van"
  },
  {
    "slug": "business-records-checklist",
    "topic": "Business basics",
    "title": "Which business records should you keep, and for how long?",
    "description": "Trace a sale from invoice to bank deposit and check which retention rules apply.",
    "tool": "Monthly records checklist",
    "image": "business-records-checklist"
  },
  {
    "slug": "when-to-register-for-vat",
    "topic": "VAT",
    "title": "When must you register for VAT?",
    "description": "Test your rolling sales and the next 30 days separately, then check what VAT could mean for a fixed quote.",
    "tool": "VAT registration checker",
    "image": "when-to-register-for-vat"
  },
  {
    "slug": "xero-bank-reconciliation",
    "topic": "Bookkeeping",
    "title": "Your first bank reconciliation in Xero",
    "description": "Practise matching one bank payment to two invoices and spot a convincing wrong match.",
    "tool": "Invoice matching exercise",
    "image": "xero-bank-reconciliation"
  },
  {
    "slug": "choosing-an-accountant",
    "topic": "Business basics",
    "title": "What should you expect from your accountant?",
    "description": "Compare two annual quotes including payroll and software, then check who handles each deadline.",
    "tool": "Fee comparison",
    "image": "choosing-an-accountant"
  },
  {
    "slug": "starting-a-business-buxton-high-peak",
    "topic": "Business basics",
    "title": "Starting a business in Buxton and the High Peak",
    "description": "See how many sales you need in a quiet month and find local start-up support.",
    "tool": "Seasonal sales planner",
    "image": "starting-a-business-buxton-high-peak"
  }
];

export default function Browse(){
 const [topic,setTopic]=useState("All guides");
 return <div className="wrap" id="guides">
 <div className="line"><h2>Browse the guides<i>.</i></h2>
 <div className="filters" role="group" aria-label="Filter by topic">
 {["All guides",...new Set(guides.map(g=>g.topic))].map(t=>
 <button key={t} type="button" aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}
 </div></div>
 <div className="tiles">
 {guides.map(g=><Link hidden={topic!=="All guides"&&topic!==g.topic} key={g.slug} className="card" href={"/knowledge-hub/"+g.slug}>
 <Image className="illustration" width={480} height={210} unoptimized src={"/"+g.image+".svg"} alt=""/>
 <div className="inside"><div className="tag">{g.topic}</div>
 <h3>{g.title}</h3><p>{g.description}</p>
 <div className="go">{g.tool}<span aria-hidden="true">→</span></div></div></Link>)}
 </div></div>;
}