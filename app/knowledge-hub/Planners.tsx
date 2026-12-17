"use client";
import {useState} from "react";

const gbp = new Intl.NumberFormat("en-GB", {style:"currency",currency:"GBP"});
const money = (pence:number) => gbp.format(pence/100).replace(/\.00$/, "");

export function Planner({tax=false}:{tax?:boolean}){
 const defaults = tax ? ["6000","2400","2"] : ["70000","25000","2500"];
 const labels = tax ? ["Payment due (£)","Already saved (£)","Transfers left"] : ["Annual sales (£)","Annual costs (£)","Monthly take-home (£)"];
 const [values,set]=useState(defaults);
 const valid=values.every((v,i)=> tax && i===2 ? /^\d+$/.test(v) && Number(v)>=1 && Number(v)<=120 : /^\d+(\.\d{1,2})?$/.test(v) && Number(v)<=999999999);
 const [x,y,z]=values.map(v=>Math.round(Number(v)*100));
 const count=Number(values[2]);
 const remaining=Math.max(0,x-y);
 const need=z*12;
 const gap=x-y-need;
 const explanation=tax
   ? remaining ? money(remaining)+" still to save across "+count+(count===1?" transfer.":" transfers.") : "Your savings cover this payment. Check the next due date separately."
   : "Profit before paying yourself is "+money(x-y)+". "+(gap>0 ? money(gap)+" would have to cover all tax and extra costs before you could reinvest anything." : gap===0 ? "That leaves nothing for tax or extra costs." : "You are short by "+money(-gap)+" even before tax and extra costs.");
 return <section id="try">
 <div className="tag">{tax?"Savings planner":"Planning tool"}</div>
 <h2>{tax?"What should you put aside?":"How much do you need at home?"}</h2>
 <p>{tax?"Use the amount still due on your HMRC statement for one deadline, including any payment on account. Count only transfers you can make before you need to pay.":"Enter a year’s sales and costs before paying yourself. Use the monthly amount your household needs after tax."}</p>
 <div className="fields">{labels.map((label,i)=><label key={label}>{label}
 <input type="number" required min={tax&&i===2?1:0} step={tax&&i===2?1:0.01} max={tax&&i===2?120:999999999} value={values[i]} onChange={e=>set(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div>
 <div className="answer" aria-live="polite">{valid ? <>
 <div>{tax?"Save per transfer":"Annual household target"}</div>
 <b>{money(tax?Math.ceil(remaining/count):need)}</b><p>{explanation}</p></> :
 <p>Enter non-negative amounts with up to two decimal places.{tax?" Use 1 to 120 whole transfers.":""}</p>}</div>
 <small>{tax?"This divides a known payment into savings targets. It does not estimate your tax liability. Adjust the final transfer for rounding.":"This is a starting budget, not an estimate of take-home pay. Allow for tax, employer costs, pensions and the cost of running each structure."}</small>
 <button type="button" onClick={()=>set(defaults)}>Reset example</button>
 </section>
}

export function CashSlider(){
 const [paid,setPaid]=useState(7000);
 const change=paid-7500;
 return <section id="try">
 <div className="tag">Try the numbers</div><h2>What if customers paid sooner?</h2>
 <p>Keep sales at £12,000 and cash payments at £7,500. Move the slider to change how much of this month’s invoices you collect.</p>
 <div className="evflex"><label htmlFor="paid">Cash received</label><output htmlFor="paid">{money(paid*100)}</output></div>
 <input id="paid" type="range" min="0" max="12000" step="100" value={paid} aria-valuetext={money(paid*100)} onChange={e=>setPaid(Number(e.target.value))}/>
 <div className="cashtrack"><div style={{width:paid/120+"%"}}/></div>
 <div aria-live="polite"><div className="row"><div><b>£4,000</b><span>Profit</span></div><div><b>{money((12000-paid)*100)}</b><span>Still owed to you</span></div>
 <div><b style={{color:change<0?"#ffb0b3":"#d3f8e6"}}>{change>0?"+":""}{money(change*100)}</b><span>Bank movement</span></div></div>
 <p>{change<0?"Collect another "+money(-change*100)+" by month end to finish with the same bank balance you started with.":change===0?"Receipts cover all payments. Your bank balance is unchanged.":"Your balance rises by "+money(change*100)+". Profit stays at £4,000 because you already recorded the sales."}</p></div>
 <button type="button" onClick={()=>setPaid(7000)}>Reset example</button>
 </section>
}