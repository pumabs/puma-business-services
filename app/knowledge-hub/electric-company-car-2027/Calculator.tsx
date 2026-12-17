"use client";
import { useState } from "react";
import {rates} from "../rates";
const car=rates["2027/28"].car;

function money(value:number, digits=0) {
  return value.toLocaleString("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:digits,maximumFractionDigits:digits});
}

export default function Calculator() {
  const [price,setPrice]=useState(40000);
  const [rate,setRate]=useState(car.income[0]/100);
  const benefit=price*car.electric/10000;
  const petrol=price*car.petrol130/10000;
  const evTax=benefit*rate/100;
  const petrolTax=petrol*rate/100;
  return (<>
<section id="estimate">
<div className="tag">Electric cars &nbsp; · &nbsp; 2027/28</div>
<h2>What would you pay?</h2>
<div className="evflex"><label htmlFor="car">Taxable list price</label><output id="priceout" htmlFor="car">{money(price)}</output></div><input id="car" type="range" min="15000" max="120000" step="1000" value={price} aria-valuetext={money(price)} onChange={e=>setPrice(Number(e.target.value))} />
<div className="evflex">Example income tax rate
<div>
{car.income.map(bp=><button type="button" key={bp} aria-pressed={rate===bp/100} onClick={()=>setRate(bp/100)}>{bp/100}%</button>)}</div></div>
<div className="row" aria-live="polite">
<div><b id="driver">{money(evTax/12,2)}</b><span>Average monthly tax</span></div>
<div><b id="bik">{money(benefit)}</b><span>Annual benefit</span></div>
<div><b id="ni">{money(benefit*car.class1A/10000,2)}</b><span>Annual employer NI</span></div></div>
<small>Assumes full-year availability, a {car.electric/100}% benefit rate, {car.class1A/100}% Class 1A NI, no employee contributions and one tax rate on the entire benefit. No salary sacrifice, shared car or private fuel benefit. Excludes lease and running costs. Scottish tax bands, changes to allowances or crossing a tax band can change your bill.</small></section>
<details id="versus">
<summary><span><span className="tag">Electric vs petrol (130 g/km CO₂)</span><strong>At the same list price, you’d pay <span id="diff">{money(petrolTax-evTax,2).replace(/\.00$/, "")}</span> less income tax a year with the EV</strong></span></summary>
<div className="compare">
<p>Both cars have a taxable list price of <b id="matchprice">{money(price)}</b>. Here’s the average monthly income tax at <b id="matchrate">{rate}%</b> for 2027/28.</p>
<div className="evflex">Electric · {car.electric/100}% benefit rate <b id="evmonthly">{money(evTax/12,2)}</b></div>
<div className="track">
<div style={{width:car.electric/car.petrol130*100+"%"}}></div></div>
<div className="evflex">Petrol · {car.petrol130/100}% benefit rate <b id="petrolmonthly">{money(petrolTax/12,2)}</b></div>
<div className="track petrol">
<div></div></div><hr />
<p>Separately, the company would save <b id="nidiff">{money((petrol-benefit)*car.class1A/10000,2).replace(/\.00$/, "")}</b> a year in Class 1A National Insurance at {car.class1A/100}%. Compare that saving with any difference in lease and running costs.</p>
<p className="note">This example uses a petrol car emitting 130 g/km of CO₂. Other models can fall into different bands. The same full-year assumptions apply to both cars. <a href="https://www.gov.uk/government/publications/check-future-rates-for-petrol-powered-and-hybrid-powered-company-cars/co2-emissions-tables-of-rates" target="_blank" rel="noopener">See HMRC’s rates ↗</a></p></div></details></>);
}
