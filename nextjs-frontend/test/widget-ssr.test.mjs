import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import contract from "../src/app/reactedge/contracts/categoryfaq/home.json" with { type: "json" };

test("homepage renders all five FAQ disclosures once outside script payloads", () => {
  const page = readFileSync(".next/server/app/index.html", "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  const items = [...page.matchAll(/<details><summary>(.*?)<\/summary><p class="categoryfaq__answer">(.*?)<\/p><\/details>/gs)];
  assert.equal(items.length, 5);
  assert.deepEqual(items.map(([, question, answer]) => ({ question, answer })), contract.data.faqs);
});

test("walking widgets render once outside script payloads", () => {
  const html = readFileSync(".next/server/app/index.html", "utf8").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  const count = (token, expected = 1) => assert.equal(html.split(token).length - 1, expected, token);

  count("data-banner-slide=");
  count('href="#walks">Explore my walks');
  count("data-usp-widget=", 3);
  const benefits = JSON.parse(readFileSync("src/app/reactedge/contracts/usp/home.json", "utf8"));
  for (const { heading, text } of benefits.data.slides) {
    count(`>${heading}<`);
    count(text);
  }
  count("data-regionmap-title=");
  count("data-contact-form=");
  count("data-contact-field=", 3);
  assert.match(html, /<fieldset disabled/);
  if (process.env.NEXT_PUBLIC_GOOGLE_API_KEY && process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID) {
    count("data-googlereviews-title=");
  }
});
