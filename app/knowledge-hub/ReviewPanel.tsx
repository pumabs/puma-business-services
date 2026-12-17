import {reviews} from "./reviews";
import "./review.css";

const display = (date:string) => new Intl.DateTimeFormat("en-GB",{
 day:"numeric", month:"long", year:"numeric", timeZone:"UTC"
}).format(new Date(date));

export default function ReviewPanel({slug}:{slug:keyof typeof reviews}){
 const info = reviews[slug];
 return <div className="pbsReview" role="group" aria-label="Guidance information">
  <div className="tag">Guidance information</div>
  <dl>
   <div><dt>Last reviewed</dt><dd><time dateTime={info.reviewed}>{display(info.reviewed)}</time></dd></div>
   <div><dt>Next scheduled review</dt><dd><time dateTime={info.next}>{display(info.next)}</time></dd></div>
   <div><dt>Applies to</dt><dd>{info.period}</dd></div>
   <div><dt>Published by</dt><dd>Puma Business Services Limited</dd></div>
  </dl>
 </div>;
}
