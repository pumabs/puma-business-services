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