"use client";
import { useState } from "react";

function money(value:number, digits=0) {
  return value.toLocaleString("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:digits,maximumFractionDigits:digits});
}

export default function Calculator() {
  const [price,setPrice]=useState(40000);
  const [rate,setRate]=useState(20);
  const benefit=price*.05;
  const petrol=price*.32;
  const evTax=benefit*rate/100;
  const petrolTax=petrol*rate/100;
  return (<>
<section id="estimate">
<div className="tag">Electric cars &nbsp; · &nbsp; 2027/28</div>
<h2>What would you pay?</h2>
<div className="evflex"><label htmlFor="car">Taxable list price</label><output id="priceout" htmlFor="car">{money(price)}</output></div><input id="car" type="range" min="15000" max="120000" step="1000" value={price} aria-valuetext={money(price)} onChange={e=>setPrice(Number(e.target.value))} />
<div className="evflex">Example income tax rate
<div>
<button type="button" aria-pressed={rate===20} onClick={()=>setRate(20)}>20%</button> 
<button type="button" aria-pressed={rate===40} onClick={()=>setRate(40)}>40%</button> 
<button type="button" aria-pressed={rate===45} onClick={()=>setRate(45)}>45%</button></div></div>
<div className="row" aria-live="polite">
<div><b id="driver">{money(evTax/12,2)}</b><span>Average monthly tax</span></div>
<div><b id="bik">{money(benefit)}</b><span>Annual benefit</span></div>
<div><b id="ni">{money(benefit*.15,2)}</b><span>Annual employer NI</span></div></div>
<small>Assumes full-year availability, a 5% benefit rate, 15% Class 1A NI, no employee contributions and one tax rate on the entire benefit. No salary sacrifice, shared car or private fuel benefit. Excludes lease and running costs. Scottish tax bands, changes to allowances or crossing a tax band can change your bill.</small></section>
<details id="versus">
<summary><span><span className="tag">Electric vs petrol (130 g/km CO₂)</span><strong>At the same list price, you’d pay <span id="diff">{money(petrolTax-evTax,2).replace(/\.00$/, "")}</span> less income tax a year with the EV</strong></span></summary>
<div className="compare">
<p>Both cars have a taxable list price of <b id="matchprice">{money(price)}</b>. Here’s the average monthly income tax at <b id="matchrate">{rate}%</b> for 2027/28.</p>
<div className="evflex">Electric · 5% benefit rate <b id="evmonthly">{money(evTax/12,2)}</b></div>
<div className="track">
<div style={{width:"15.625%"}}></div></div>
<div className="evflex">Petrol · 32% benefit rate <b id="petrolmonthly">{money(petrolTax/12,2)}</b></div>
<div className="track petrol">
<div></div></div><hr />
<p>Separately, the company would save <b id="nidiff">{money((petrol-benefit)*.15,2).replace(/\.00$/, "")}</b> a year in Class 1A National Insurance at 15%. Compare that saving with any difference in lease and running costs.</p>
<p className="note">This example uses a petrol car emitting 130 g/km of CO₂. Other models can fall into different bands. The same full-year assumptions apply to both cars. <a href="https://www.gov.uk/government/publications/check-future-rates-for-petrol-powered-and-hybrid-powered-company-cars/co2-emissions-tables-of-rates" target="_blank" rel="noopener">See HMRC’s rates ↗</a></p></div></details></>);
}
