import Link from "next/link";
import Image from "next/image";
import Browse from "./Browse";
import "./collection.css";
export const metadata={
 title:"Knowledge Hub",
 description:"Explore Puma’s guides and interactive tools for business structures, Self Assessment, cash flow, company cars, CIS, expenses, tax dates, dividends, day rates, homeworking, Making Tax Digital and director loans.",
 alternates:{canonical:"/knowledge-hub"}
};
export default function Hub(){
 return <div id="main-content" tabIndex={-1} className="pbsHub">
 <div className="dark"><div className="wrap hero"><div className="intro">
 <div className="tag">Puma Business Services</div><h1>Knowledge <em>Hub<i>.</i></em></h1>
 <p>Practical guides and interactive calculators to help you plan your tax bill, manage cash flow and make decisions about your business.</p>
 <a className="btn" href="#guides">Explore all 12 guides &nbsp; ↓</a></div>
 <Link className="feature" href="/knowledge-hub/electric-company-car-2027">
 <Image src="/puma-electric-car.svg" alt="" width={560} height={450} unoptimized/>
 <span>Featured &nbsp; · &nbsp; <b>Electric vs petrol company cars &nbsp; →</b></span></Link></div></div>
 <Browse/>
 <div className="band"><div className="wrap contact"><div><h2>Have a question about your figures?</h2>Talk to Puma about what these examples mean for your business.</div>
 <Link className="btn" href="/contact">Get in Touch &nbsp; →</Link></div></div></div>;
}