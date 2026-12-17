"use client";
import {useState} from "react";
import {rates} from "./rates";
const pay=rates.payroll2026,ct=rates.corporation2026;
const checks=[
  "Find a sales invoice and match it to a customer payment.",
  "Explain any difference using a settlement report, credit note or fee invoice.",
  "Match a purchase receipt to the bank or card payment and record its purpose.",
  "Locate the purchase documents for an asset or confirm none were bought.",
  "Check which retention rules and open enquiries apply to this folder.",
  "Restore a sample file from backup and open its attachments."
];
const options:[string,string,string,[string,number,number?,number?][],string][]=[
  [
    "Hiring budget",
    "How much work pays for the hire?",
    "Enter gross pay and the percentage of each sale left after direct costs. Include any extra monthly costs such as software or insurance.",
    [
      [
        "Monthly gross pay (£)",
        2000
      ],
      [
        "Other monthly costs (£)",
        0
      ],
      [
        "Contribution margin (%)",
        60,
        0.01,
        100
      ]
    ],
    "Category A employee, monthly pay and a 3% employer pension on qualifying earnings. No Employment Allowance or other relief. Budget estimate only. Check minimum wage separately."
  ],
  [
    "Marginal relief calculator",
    "What will the next job leave you?",
    "Enter expected taxable profit before the job and the extra profit after its costs. Try £49,500 as the starting point to cross the lower limit.",
    [
      [
        "Starting profit (£)",
        100000
      ],
      [
        "Extra profit (£)",
        1000,
        0.01
      ]
    ],
    "Assumes a qualifying UK trading company, a full year, no associated companies and no relevant distributions. Estimates are rounded to pennies."
  ],
  [
    "Purchase finance",
    "What will you pay in total?",
    "Use the same VAT basis throughout. Count only regular instalments and enter any separate final payment once. Assume you take ownership at the end.",
    [
      [
        "Cash price (£)",
        24000
      ],
      [
        "Deposit (£)",
        3000
      ],
      [
        "Monthly payment (£)",
        380
      ],
      [
        "Number of payments",
        48,
        1,
        240
      ],
      [
        "Separate final payment (£)",
        5000
      ],
      [
        "Other fees (£)",
        150
      ]
    ],
    "Illustrative quote. This compares cash payments before tax, running costs and resale. It excludes the time value of money. Check for fees built into the instalments."
  ],
  [
    "Monthly records check",
    "Could you retrace this month’s payments?",
    "Choose a month and tick each task once you have the evidence. Keep a note of anything missing in your own files.",
    [],
    "This is a sample check. Ticks clear when you reload the page. Keep records while a check is open and confirm all applicable deadlines before deleting anything."
  ]
];
const gbp=(p:number)=>(p/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'}).replace(/\.00$/,'');
export function Planner({index:i}:{index:number}){
const [tag,q,desc,fields,note]=options[i];
const initial=fields.map(f=>String(f[1]));
const [values,set]=useState(initial);
const [ticks,tick]=useState(checks.map(()=>false));
const n=ticks.filter(Boolean).length;
const vals=values.map(Number);
const invalid=vals.map((v,j)=>!values[j]||!Number.isFinite(v)||v<(fields[j][2]??0)||v>(fields[j][3]??99999999)||(i===2&&j===3?!Number.isInteger(v):Math.round(v*100)/100!==v));
const [a,b,c,d,e,f]=vals.map(v=>Math.round(v*100));
let cap='',result='',detail='';
if(invalid.some(Boolean))detail=['Enter positive pay, non-negative costs and a margin above zero up to 100%.','Enter non-negative starting profit and positive extra profit.','Enter non-negative amounts and 1 to 240 whole payments.'][i]+' Use up to two decimal places for amounts.';
else if(i===0){
let ni=Math.floor((Math.max(0,a-pay.threshold*100)*pay.ni+50)/100),pen=Math.round(Math.max(0,Math.min(pay.upper*100,a)-pay.lower*100)*pay.pension/100),total=a+b+ni+pen
cap='Monthly cost including extras';result=gbp(total);detail='Employer NI '+gbp(ni)+' · Pension '+gbp(pen)+'. At this margin you need '+gbp(Math.ceil(total*10000/c))+' in extra monthly sales before VAT.'}
else if(i===1){
const tax=(p:number)=>Math.round((p<=ct.lower*100?p*ct.small*2:p*ct.main*2-Math.max(0,ct.upper*100-p)*ct.fraction)/200)
let x=tax(a),y=tax(a+b);cap='Extra Corporation Tax';result=gbp(y-x);detail='The estimated bill moves from '+gbp(x)+' to '+gbp(y)+'. You retain '+gbp(b-y+x)+' of the extra profit after tax.'}
else if(i===2){let total=b+c*(d/100)+e+f;cap='Total paid to own the van';result=gbp(total);detail='Regular payments total '+gbp(c*(d/100))+'. '+(total===a?'Both prices are equal.':gbp(Math.abs(total-a))+(total>a?' more':' less')+' than the cash price.') }

else{cap='Sample checks completed';result=n+' of 6';detail=n===6?'Sample complete. Follow up any exceptions and repeat next month.':'Next step · '+checks[ticks.indexOf(false)]}
return <section id="try" className="budget"><div className="tag">{tag}</div><h2>{q}</h2><p>{desc}</p>
{i===3?<div className="tasks">{checks.map((t,j)=><label key={t}><input type="checkbox" checked={ticks[j]} onChange={()=>tick(ticks.map((v,k)=>j===k?!v:v))}/>{t}</label>)}<progress aria-label="Checks complete" value={n} max={6}/></div>:
<div className="entry">{fields.map(([name,,min=0,max=99999999],j)=><label key={name}>{name}<input type="number" required min={min} max={max} step={i===2&&j===3?1:0.01} value={values[j]} aria-invalid={invalid[j]} onChange={e=>set(values.map((v,k)=>j===k?e.target.value:v))}/></label>)}</div>}
<div className="answer" aria-live="polite"><div id="caption">{cap}</div><b id="answer">{result}</b><p id="explain">{detail}</p></div>
<small>{note}</small><div><button type="button" id="reset" onClick={()=>{set(initial);tick(checks.map(()=>false))}}>{i===3?'Clear ticks':'Reset example'}</button></div></section>}