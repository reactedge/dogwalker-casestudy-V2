import type { Metadata } from "next";
import CardContent from "@/components/CardContent";
import HeroCard from "@/components/HeroCard";
import CategoryFaq from "./reactedge/widgets/CategoryFaq";
import Header from "./Home/Header";
import Usp from "./reactedge/widgets/Usp";
import Banner from "./reactedge/widgets/Banner";
import "@/styles/widgets.css";
import About from "./Home/About";
import Walks from "./Home/Walks";
import Contact from "./Home/Contact";
import { siteUrl } from "./site";
import "@/styles/faq.css";

const title = "Shore Paws | Morning dog walks";
const description = "Early starts, coastal paths and plenty of play. Explore personal dog walks for every breed, size and energy level.";
const url = new URL("/", siteUrl);

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Shore Paws", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroCard>
          <Banner />
        </HeroCard>
        <Usp />
        <About />
        <Walks />
        <section id="faq" aria-label="Walking FAQs" className="wrap">
          <CardContent><CategoryFaq /></CardContent>
        </section>
        <Contact />
      </main>
    </>
  );
}
