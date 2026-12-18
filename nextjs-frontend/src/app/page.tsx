import type { Metadata } from "next";
import CardContent from "@/components/CardContent";
import HeroCard from "@/components/HeroCard";
import CategoryFaq from "./reactedge/widgets/CategoryFaq";
import { siteUrl } from "./site";
import "@/styles/faq.css";

const title = "ReactEdge Go | Frequently asked questions";
const description = "Learn how ReactEdge Go brings reusable widgets and AI coding agent skills together in a Next.js starter project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: { title, description, url: siteUrl, type: "website" },
};

export default function Home() {
  return (
    <main>
      <HeroCard>
        <h1>ReactEdge <span>Go</span></h1>
        <p>A Next.js starter for building sites with reusable widgets and AI coding agents.</p>
      </HeroCard>
      <CardContent>
        <CategoryFaq />
      </CardContent>
    </main>
  );
}
