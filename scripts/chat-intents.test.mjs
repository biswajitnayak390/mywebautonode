import test from "node:test";
import assert from "node:assert/strict";
import { matchTopic, enquiryKind } from "../lib/chat-intents.ts";
const cases = [
  ["Sitecore XP to XM Cloud", undefined, "migration"],
  ["How much does Sitecore migration cost?", undefined, "estimate"],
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
  test(question, () => assert.equal(matchTopic(question, previous), expected));
}
for (const [topic, context, expected] of [
  ["estimate", "migration", "migration"],
  ["timeline", "website", "website"],
  ["mvc", undefined, "migration"],
  ["estimate", "headless", "project"],
]) {
  test("Enquiry routing: " + topic + "/" + context, () => assert.equal(enquiryKind(topic, context), expected));
}
