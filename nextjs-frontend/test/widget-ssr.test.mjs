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
