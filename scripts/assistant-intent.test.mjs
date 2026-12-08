import test from "node:test";
import assert from "node:assert/strict";
import { matchAssistantTopic } from "../lib/assistant-intent.mjs";

const cases = [
  ["Sitecore XP to XM Cloud", undefined, "migration"],
  ["How much does Sitecore migration cost?", undefined, "pricing"],
  ["How long?", "migration", "timeline"],
  ["Sitecore MVC to Next.js migration", undefined, "mvc"],
  ["Sitecore page returns 404", undefined, "publishing"],
  ["404", "migration", "publishing"],
  ["Website SEO performance", undefined, "website"],
  ["Contentful and Next.js", undefined, "headless"],
  ["RAG chatbot", undefined, "chatbot"],
  ["Talk to a human", undefined, "project"],
  ["About AutonodeAI", undefined, "about"],
  ["Tell me more", "headless", "headless"],
  ["Sitecore JSS", undefined, "sitecore"],
  ["My password", undefined, "other"],
  ["What is the weather?", undefined, "other"],
];
for (const [question, previous, expected] of cases) {
  test(question, () => assert.equal(matchAssistantTopic(question, previous), expected));
}
