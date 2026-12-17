"use client";
import {rates} from "./rates";
import {useState} from "react";
const dates=[
['01 Jan','Company','Corporation Tax payment','For a 31 March 2026 period end, assuming no instalments. Aim for cleared funds by 31 December 2026.'],
['31 Jan','Personal','Online return and payment','2025/26 online return, balancing payment and first 2026/27 payment on account if due. Sunday deadline. Aim to pay by Friday 29 January.'],
['31 Mar','Company','Company Tax Return','For a period ending 31 March 2026. The usual return deadline is 12 months after the period end.'],
['05 Apr','Personal','Personal tax year ends','Close your 2026/27 records. Gather income, expenses and tax already deducted.'],
['06 Apr','Personal','Making Tax Digital for Income Tax','If your 2025/26 gross qualifying income from self-employment and property combined exceeded £30,000, check whether you must start on 6 April 2027. Exemptions can apply. If already in the scheme, continue reporting.'],
['06 Apr','Payroll','Benefits through payroll','Check company cars, vans, related fuel and medical benefits before your first 2027/28 payroll. Check HMRC exceptions.'],
['06 Jul','Payroll','Expenses and benefits reporting','Complete required 2026/27 forms and give employees their information. Check benefits already payrolled to avoid duplication.'],
['19 Jul','Payroll','Class 1A NI by cheque','If paying by cheque, allow time for HMRC to receive payment. Use the 22 July date instead for electronic payment.'],
['22 Jul','Payroll','Class 1A NI electronically','Electronic payment deadline for annual 2026/27 Class 1A National Insurance on benefits.'],
['31 Jul','Personal','Second payment on account','If due for 2026/27. Saturday deadline. Aim to pay by Friday 30 July.'],
['05 Oct','Personal','Notify HMRC if required','If you need to tell HMRC that you must file for 2026/27, do so by this date. Check registration in advance.'],
['31 Oct','Personal','Paper return deadline','Standard 2026/27 paper returns must reach HMRC by this Sunday. Allow time for delivery. Check whether you must file digitally.'],
['31 Dec','Company','Annual accounts','Example for a private company with a 31 March 2027 year end and an established nine-month filing cycle. Check Companies House for your actual date.']];
export function Diary(){
 const [topic,setTopic]=useState("All");
 const shown=dates.filter(d=>topic==="All"||d[1]===topic);
 return <section id="try">
 <div className="tag">Filter by responsibility</div><h2>2027 at a glance</h2>
 <p>Choose a category to narrow the list. Add your own VAT, PAYE, CIS and quarterly reporting dates separately.</p>
 <div className="options" role="group" aria-label="Filter deadlines">{["All","Company","Personal","Payroll"].map(t=>
 <button key={t} type="button" aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div>
 <p aria-live="polite">{shown.length} entries shown</p>
 {shown.map(([day,category,title,detail])=><div className="event" key={title}>
 <b>{day}</b><div><small>{category}</small><strong>{title}</strong><p>{detail}</p></div></div>)}
 <small>Payment targets allow extra time. Filing deadlines still apply on weekends. Check your HMRC account before relying on any date.</small>
 </section>
}
const dividendRates=rates["2027/28"].dividends;
const allowance=dividendRates.allowanceGBP;
const tools={
 cis:{heading:"CIS payment checker",question:"What should reach your bank?",intro:"Enter the invoice before VAT and the direct materials cost accepted by the contractor. Choose the rate HMRC confirmed.",fields:["Invoice before VAT (£)","Qualifying materials (£)"],values:["1000","200"],rates:rates.december2026.cis,initial:1,caption:"Estimated bank payment",note:"Assumes no VAT charged, no retention and no other exclusions or adjustments. CIS is a payment towards tax and does not reduce sales."},
 expense:{heading:"Expense calculator",question:"What does the purchase really cost?",intro:"Choose the rate of relief that applies to the whole expense. The company pays the supplier in full.",fields:["Allowable expense (£)"],values:["600"],rates:rates.december2026.expense,initial:1,caption:"Cost after tax relief",note:"Assumes a fully deductible revenue cost in one period. Ignores VAT, losses, capital allowances and marginal relief. Select 0% to model no immediate saving. This tool does not determine your company’s rate."},
 dividend:{heading:"Dividend estimator",question:"How much should you set aside?",intro:"Enter one dividend and your unused dividend allowance. Choose the rate that applies to all of the taxable amount.",fields:["Gross dividend (£)","Allowance left (£)"],values:["5000",String(allowance)],rates:dividendRates.bands,initial:0,caption:"Dividend after personal tax",note:"For 2027/28. Assumes your Personal Allowance is used up and no band crossing or allowance taper. Excludes company tax on profits. This estimates personal dividend tax only."}
};
const gbp=new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"});
const money=(pence:number)=>gbp.format(pence/100).replace(/\.00$/,"");
export function Estimate({kind}:{kind:keyof typeof tools}){
 const t=tools[kind];
 const [fields,setFields]=useState(t.values);
 const [index,setIndex]=useState(t.initial);
 const [amount,excluded=0]=fields.map(f=>Math.round(Number(f)*100));
 const rate=t.rates[index];
 const basis=Math.max(0,amount-excluded);
 const tax=Math.round(basis*rate/10000);
 const error=fields.some(f=>!/^\d+(\.\d{1,2})?$/.test(f)||Number(f)>99999999)
 ? "Use amounts from £0 to £99,999,999 with up to two decimal places."
 :kind==="cis"&&excluded>amount?"Materials cannot exceed the invoice amount."
 :kind==="dividend"&&excluded>allowance*100?"The unused allowance cannot exceed £"+allowance+".":"";
 return <section id="try">
 <div className="tag">{t.heading}</div><h2>{t.question}</h2><p>{t.intro}</p>
 <div className="fields">{t.fields.map((label,j)=><label key={label}>{label}
 <input type="number" required min="0" step="0.01" max={kind==="dividend"&&j===1?allowance:99999999} value={fields[j]} onChange={e=>setFields(fields.map((v,k)=>k===j?e.target.value:v))}/></label>)}</div>
 <div className="options" role="group" aria-label="Select rate">{t.rates.map((r,j)=>
 <button type="button" key={r} aria-pressed={index===j} onClick={()=>setIndex(j)}>{r/100}%{kind==="cis"&&!r?" gross":""}</button>)}</div>
 <div className="answer" aria-live="polite">{error?<p>{error}</p>:<>
 <div>{t.caption}</div><b>{money(amount-tax)}</b>
 <p>{kind==="cis"?money(basis)+" subject to CIS at "+rate/100+"%. The contractor withholds "+money(tax)+".":kind==="expense"?"Estimated Corporation Tax saving of "+money(tax)+" at "+rate/100+"%.":money(basis)+" taxed at "+rate/100+"%. Set aside "+money(tax)+" for personal tax."}</p></>}</div>
 <small>{t.note}</small><button type="button" onClick={()=>{setFields(t.values);setIndex(t.initial)}}>Reset example</button>
 </section>
}
