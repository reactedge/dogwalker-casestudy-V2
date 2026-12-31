import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { email } from "../site";
import ContactUs from "../reactedge/widgets/ContactUs";
import RegionMap from "../reactedge/widgets/RegionMap";
import { contract, coverage, hasBoundary } from "../reactedge/contracts/regionmap/home";

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap split">
        <section id="area" aria-label={contract.data.title}>
          <MapPin size={34} />
          <RegionMap contract={contract} enabled={hasBoundary} />
          <p>{coverage}</p>
          <Link className="link" href="/privacy">Privacy and cookies</Link>
        </section>
        <section aria-label="Walking enquiries">
          <ContactUs />
          <a className="button" href={`mailto:${email}?subject=Dog%20walking%20enquiry`}><Mail size={20} />{email}</a>
        </section>
      </div>
    </footer>
  );
}
