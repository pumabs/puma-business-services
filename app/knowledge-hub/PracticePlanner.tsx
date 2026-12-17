"use client";
import {useState} from "react";
import {rates} from "./rates";
const options:[string,string,string,[string,number][],string][]=[
  [
    "VAT registration",
    "Which test needs attention?",
    "Use VAT-taxable sales only. Enter the 12-month total before the latest month, then replace the oldest month. Check the next 30 days separately. Use zero only if you expect no taxable sales.",
    [
      [
        "Previous 12 months (£)",
        87000
      ],
      [
        "Oldest month to remove (£)",
        6000
      ],
      [
        "Latest month (£)",
        11000
      ],
      [
        "Next 30 days alone (£)",
        12000
      ]
    ],
    "For UK-established businesses under the usual rules. Check earlier months for a previous trigger. Special rules and exceptions can apply."
  ],
  [
    "Practice activity",
    "Can you match the £900 receipt?",
    "The payment reference says “Oak Works 104 + 105”. Select the invoices listed on the customer’s remittance. One invoice belongs to another customer.",
    [
      [
        "Oak Works · 104 · £600",
        600
      ],
      [
        "Hill Farm · 208 · £300",
        300
      ],
      [
        "Oak Works · 105 · £300",
        300
      ]
    ],
    "Fictional records for practice. This exercise does not connect to Xero or change your accounts."
  ],
  [
    "Quote comparison",
    "Which quote costs less over a year?",
    "Compare equivalent work on the same VAT basis. Enter zero for extras already included in the monthly price. Include any catch-up fees in the annual extras.",
    [
      [
        "A · Monthly fee (£)",
        150
      ],
      [
        "B · Monthly fee (£)",
        220
      ],
      [
        "A · Annual payroll (£)",
        600
      ],
      [
        "B · Annual payroll (£)",
        0
      ],
      [
        "A · Other annual extras (£)",
        300
      ],
      [
        "B · Other annual extras (£)",
        0
      ]
    ],
    "Assumes 12 monthly payments. Ask both firms to confirm the scope, exclusions and price for any additional work."
  ],
  [
    "Seasonal sales planner",
    "How many sales will you need?",
    "Use the same basis for all costs and prices. Enter a realistic sales count for a slow month. The income target is what you want left before personal tax.",
    [
      [
        "Fixed monthly costs (£)",
        1200
      ],
      [
        "Income target (£)",
        1800
      ],
      [
        "Price per sale (£)",
        50
      ],
      [
        "Direct cost per sale (£)",
        20
      ],
      [
        "Quiet month sales",
        60
      ]
    ],
    "Simple sole trader example with one product and constant costs. Allow separately for tax, stock purchases, loan repayments and the time customers take to pay."
  ]
];
const gbp=(p:number)=>(p/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'}).replace(/\.00$/,'');
export function Planner({index:i}:{index:number}){
const [tag,q,desc,fields,note]=options[i];
const initial=fields.map(f=>String(f[1]));
const [values,set]=useState(initial);
const [ticks,tick]=useState(fields.map(()=>false));
const vals=values.map(Number);
const whole=(j:number)=>i===3&&j===4;
const invalid=vals.map((v,j)=>!values[j]||!Number.isFinite(v)||v<0||v>999999||(whole(j)?!Number.isInteger(v):Math.round(v*100)/100!==v));
const [a,b,c,d,e,f]=vals.map(v=>Math.round(v*100));
let cap='',result='',detail='';
if(invalid.some(Boolean))detail='Use amounts between zero and 999,999 with up to two decimal places. Enter whole numbers for sales counts.'
else if(i===0){
let total=a-b+c,t=rates.vatRegistration2026*100
if(b>a)detail='The oldest month cannot exceed the 12-month total that includes it.'
else{cap='Updated rolling turnover';result=gbp(total);detail=(total>t?gbp(total-t)+' above the threshold. Check the first month you went over and the registration deadline. ':total===t?'Exactly at the threshold. This total alone does not trigger registration. ':gbp(t-total)+' below the rolling threshold. ')+(d>t?'The next 30 days alone exceed the threshold. Check registration immediately from the date you first expected this.':'The next 30 days alone do not exceed the threshold.')+(a>t?' Your previous total already exceeded the threshold. A later fall does not cancel an earlier obligation. Check the first breach now.':'')}}
else if(i===1){let [x,y,z]=ticks,rest=90000-(x?60000:0)-(y?30000:0)-(z?30000:0)
cap=rest<0?'Overallocated':'Left to allocate';result=gbp(Math.abs(rest));detail=y?'Wrong customer. Even if the totals agree, Hill Farm is not on this remittance. Remove invoice 208.':rest?'Check the two Oak Works invoice numbers against the reference.':'Correct match. The £900 clears both Oak Works invoices. No new sale is needed.'}
else if(i===2){let A=a*12+c+e,B=b*12+d+f;cap=A===B?'Same annual cost':'Annual saving with quote '+(A<B?'A':'B');result=gbp(Math.abs(A-B));detail='A costs '+gbp(A)+' a year. B costs '+gbp(B)+'. Compare who handles deadlines, support and handover before choosing.'}
else {let m=c-d,left=m*(e/100)-a;cap='Quiet month after fixed costs';result=gbp(left);detail=m<=0?'Each sale leaves nothing towards overheads or makes a loss. Review the price and direct costs.':'Sales to cover fixed costs · '+Math.ceil(a/m)+'. Sales to reach your income target · '+Math.ceil((a+b)/m)+'. '+(left<b?'Shortfall against target · '+gbp(b-left)+'.':left===b?'You meet the target exactly.':'Above target by '+gbp(left-b)+'.')}

return <section id="try" className="budget"><div className="tag">{tag}</div><h2>{q}</h2><p>{desc}</p>
{i===1?<div className="tasks">{fields.map(([t],j)=><label key={t}><input type="checkbox" checked={ticks[j]} onChange={()=>tick(ticks.map((v,k)=>j===k?!v:v))}/>{t}</label>)}</div>:
<div className="entry">{fields.map(([name],j)=><label key={name}>{name}<input type="number" required min={0} max={999999} step={whole(j)?1:0.01} value={values[j]} aria-invalid={invalid[j]} onChange={e=>set(values.map((v,k)=>j===k?e.target.value:v))}/></label>)}</div>}
<div className="answer" aria-live="polite"><div id="caption">{cap}</div><b id="answer">{result}</b><p id="explain">{detail}</p></div>
<small>{note}</small><div><button type="button" id="reset" onClick={()=>{set(initial);tick(fields.map(()=>false))}}>Reset example</button></div></section>}