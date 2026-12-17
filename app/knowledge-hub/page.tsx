import Link from "next/link";
import Image from "next/image";
import Browse from "./Browse";
import "./collection.css";
export const metadata={
 title:"Knowledge Hub",
 description:"Explore 20 Puma guides and tools for small businesses, from VAT registration and Xero to hiring, pricing and starting up in the High Peak.",
 alternates:{canonical:"/knowledge-hub"}
};
export default function Hub(){
 return <div id="main-content" tabIndex={-1} className="pbsHub">
 <div className="dark"><div className="wrap hero"><div className="intro">
 <div className="tag">Puma Business Services</div><h1>Knowledge <em>Hub<i>.</i></em></h1>
 <p>Practical guides and interactive calculators to help you plan your tax bill, manage cash flow and make decisions about your business.</p>
 <a className="btn" href="#guides">Explore all 20 guides &nbsp; ↓</a></div>
 <Link className="feature" href="/knowledge-hub/electric-company-car-2027">
 <Image src="/puma-electric-car.svg" alt="" width={560} height={450} unoptimized/>
 <span>Featured &nbsp; · &nbsp; <b>Electric vs petrol company cars &nbsp; →</b></span></Link></div></div>
 <Browse/>
 <div className="band"><div className="wrap contact"><div><h2>Have a question about your figures?</h2>Talk to Puma about what these examples mean for your business.</div>
 <Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>;
}