import Link from "next/link";
import Image from "next/image";
import "./guide.css";

export const metadata = {
 title: "Knowledge Hub",
 description: "Practical tax guides and calculators from Puma Business Services for UK business owners.",
 alternates: {canonical: "/knowledge-hub"}
};

export default function KnowledgeHub(){
 return (<div id="main-content" tabIndex={-1} className="pumaEV">
 <div className="hero"><div className="wrap evflex">
 <div className="lead"><div className="tag">Puma Business Services</div>
 <h1>Knowledge <em>Hub<i>.</i></em></h1>
 <p>Practical tax guides and calculators for UK business owners.</p></div></div></div>
 <div className="wrap evflex feature">
 <div className="lead"><div className="tag">Vehicles · 2027/28</div>
 <h2>Is an electric company car worth it in 2027?</h2>
 <p>Compare the tax on electric and petrol cars at the same list price. See what changes on your payslip and what the business pays.</p>
 <Link className="btn" href="/knowledge-hub/electric-company-car-2027">Read the guide and try the calculator →</Link></div>
 <Image className="ev-art" src="/puma-electric-car.svg" width={560} height={450} unoptimized alt="Electric car charging beside the hills at sunset" /></div></div>);
}
