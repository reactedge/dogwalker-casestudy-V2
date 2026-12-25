import { Mail, MapPin } from "lucide-react";
import { area, email } from "../site";

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap split">
        <section id="area" aria-labelledby="coverage">
          <MapPin size={34} />
          <h2 id="coverage">Areas I cover</h2>
          <p>{area || "I walk along the coast and nearby paths."} Send your postcode and I’ll confirm if I can reach you.</p>
          {area && <iframe loading="lazy" title="Walking area" src={`https://www.google.com/maps?q=${encodeURIComponent(area)}&output=embed`}/>}
        </section>
        <section aria-labelledby="hello">
          <h2 id="hello">Get in touch</h2>
          <p>Tell me about your dog, where you live and which mornings work best. I’ll reply with availability and prices.</p>
          <a className="button" href={`mailto:${email}?subject=Dog%20walking%20enquiry`}><Mail size={20} />{email}</a>
        </section>
      </div>
    </footer>
  );
}
