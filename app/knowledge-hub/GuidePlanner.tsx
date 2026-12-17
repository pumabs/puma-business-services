"use client";
import {useState} from "react";
import {rates} from "./rates";
const rules={home:rates.home2026,threshold:rates.mtdApril2027,loan:rates.smallLoans2026};
const allowance=(h:number)=>rules.home.find(([v])=>h>=v)?.[1]??0;
const options:[string,string,string,[string,number,number?,number?][],string][]=[
  [
    "Day rate planner",
    "What should a paid day earn?",
    "Enter your annual target before personal tax and the days you expect to invoice. The margin is the share of your selling price left after your time and overheads.",
    [
      [
        "Target earnings (£)",
        36000
      ],
      [
        "Annual overheads (£)",
        9000
      ],
      [
        "Billable days",
        180,
        1,
        365
      ],
      [
        "Target margin (%)",
        20,
        0,
        99
      ]
    ],
    "The rate rounds up to the next penny. Add job-specific costs and VAT where applicable. Your earnings target is a pricing allowance, not a deductible wage for a sole trader."
  ],
  [
    "Sole traders only",
    "How much can you deduct?",
    "Enter whole hours worked at home for your trade in each month. The example uses eight busy months and four quieter ones. Change any month to see how the annual deduction moves.",
    [
      [
        "Apr 26",
        60,
        0,
        720
      ],
      [
        "May",
        60,
        0,
        744
      ],
      [
        "Jun",
        60,
        0,
        720
      ],
      [
        "Jul",
        60,
        0,
        744
      ],
      [
        "Aug",
        60,
        0,
        744
      ],
      [
        "Sep",
        60,
        0,
        720
      ],
      [
        "Oct",
        60,
        0,
        744
      ],
      [
        "Nov",
        60,
        0,
        720
      ],
      [
        "Dec",
        30,
        0,
        744
      ],
      [
        "Jan 27",
        30,
        0,
        744
      ],
      [
        "Feb",
        30,
        0,
        672
      ],
      [
        "Mar",
        30,
        0,
        744
      ]
    ],
    "Simplified household running costs only. Do not claim the same costs twice. This tool is for eligible sole traders, not employees or limited companies."
  ],
  [
    "April 2027 threshold check",
    "Does your combined income exceed £30,000?",
    "Use your 2025/26 return. Add the turnover of all your sole trades and your qualifying share of property income. Leave out employment pay, dividends and limited company sales.",
    [
      [
        "Sole trade turnover (£)",
        24000
      ],
      [
        "Property income (£)",
        9000
      ]
    ],
    "This checks the income threshold only. It assumes continuing activities and a full year. Check prior obligations, exemptions, deferrals and special cases with HMRC."
  ],
  [
    "Director’s loan tracker",
    "Which way does the balance run?",
    "Start with a zero balance. Enter the transactions in the order shown. Leave out payments already recorded as salary or properly declared dividends.",
    [
      [
        "Director lends company (£)",
        3000
      ],
      [
        "Company costs you paid (£)",
        400
      ],
      [
        "First withdrawal (£)",
        2000
      ],
      [
        "Further withdrawal (£)",
        2000
      ]
    ],
    "Assumes one director and no other transactions. Check the complete ledger and any other loans. This shows balances only and does not calculate tax or authorise withdrawals."
  ]
];
const gbp=(n:number)=>n.toLocaleString('en-GB',{style:'currency',currency:'GBP'}).replace(/\.00$/,'');
const direction=(n:number)=>n>0?'Company owes you':n<0?'You owe the company':'Balance settled';
export function Planner({index:i}:{index:number}){
const [tag,q,desc,fields,note]=options[i];
const initial=fields.map(f=>String(f[1]));
const [values,set]=useState(initial);
const vals=values.map(Number),[a,b,c,d]=vals;
const whole=(j:number)=>i===1||(i===0&&j===2);
const invalid=vals.map((v,j)=>!values[j]||!Number.isFinite(v)||v<(fields[j][2]??0)||v>(fields[j][3]??99999999)||(whole(j)?!Number.isInteger(v):Math.round(v*100)/100!==v));
let cap='',result='',detail='';
if(invalid.some(Boolean))detail=['Use positive whole days up to 365 and a margin from 0% to 99%. Enter non-negative amounts with up to two decimal places.','Use whole hours between zero and the hours available in each month.','Enter both amounts using zero or positive figures with up to two decimal places.','Enter zero or positive amounts with up to two decimal places.'][i];
else if(i===0){const cost=Math.round(a*100)+Math.round(b*100),r=10000-Math.round(d*100);cap='Target day rate before VAT';result=gbp(Math.ceil(cost*10000/(c*r))/100);detail='Your starting cost is '+gbp(cost/(100*c))+' per billable day. At the target rate, '+c+' paid days would bring in '+gbp(Math.ceil(cost*10000/(c*r))*c/100)+' before VAT and extra job costs.'}
else if(i===1){cap='Total flat-rate deduction';result=gbp(vals.reduce((sum,h)=>sum+allowance(h),0));detail=vals.filter(h=>allowance(h)>0).length+' of 12 months qualify. Compare the annual total with a reasonable business share of eligible actual costs.'}
else if(i===2){const sum=Math.round(a*100)+Math.round(b*100),diff=sum-rules.threshold*100;cap='Combined qualifying income';result=gbp(sum/100);detail=diff>0?gbp(diff/100)+' above the threshold. You generally need to start on 6 April 2027 if you are not already in the scheme and no exemption or deferral applies.':(diff===0?'Exactly at the threshold. ':gbp(-diff/100)+' below the threshold. ')+'This figure alone does not trigger the April 2027 intake. If already in the scheme, check with HMRC before stopping. Check your 2026/27 figures separately for April 2028.'}
else{let [l,e,w,z]=vals.map(x=>Math.round(x*100)),first=l+e-w,end=first-z;cap=direction(end);result=gbp(Math.abs(end)/100);detail='After the first withdrawal: '+direction(first).toLowerCase()+' '+gbp(Math.abs(first)/100)+'. '+(end<0?'Check any amount still outstanding at the company year end. ':'')+(end< -rules.loan*100?'This loan also exceeds '+gbp(rules.loan)+'. Check the benefit rules.':'Check the peak combined loan balance separately.')}

return <section id="try"><div className="tag">{tag}</div><h2>{q}</h2><p>{desc}</p>
<div className={i===1?'entry hours':'entry'}>{fields.map(([name,,min=0,max=99999999],j)=>
<label key={name}>{name}<input type="number" required min={min} max={max} step={whole(j)?1:0.01} value={values[j]} aria-invalid={invalid[j]} onChange={e=>set(values.map((v,k)=>j===k?e.target.value:v))}/>
{i===1&&<span className="allow">{invalid[j]?'Check hours':gbp(allowance(vals[j]))}</span>}</label>)}</div>
<div className="answer" aria-live="polite"><div id="caption">{cap}</div><b id="answer">{result}</b><p id="explain">{detail}</p></div>
<small>{note}</small><div><button type="button" id="reset" onClick={()=>set(initial)}>Reset example</button></div></section>}
