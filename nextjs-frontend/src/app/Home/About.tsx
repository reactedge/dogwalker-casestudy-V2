import GoogleReviews from "../reactedge/widgets/GoogleReviews";
import Image from "next/image";
import { reviews } from "../site";

export default function About() {
  return (
    <section className="wrap split" id="about" aria-labelledby="me">
      <Image src="/trail.webp" alt="Two dogs exploring a coastal path with their walker" width={900} height={600}/>
      <div>
        <small>About me</small>
        <h2 id="me">I’m a morning person.</h2>
        <p>Give me a quiet beach, a dog for company and a reason to get my boots sandy, and I’m happy.</p>
        <p>I love a good run, but some of my favourite walks barely get going.
          If your dog wants to spend ten minutes investigating one patch of grass, we’ve got time.</p>
        <GoogleReviews url={reviews} />
      </div>
    </section>
  );
}
