export type Topic = "migration" | "sitecore" | "headless" | "chatbot" | "website" | "project" | "other" | "estimate" | "timeline" | "publishing" | "mvc" | "about";

export function matchTopic(question: string, previous?: Topic): Topic {
  const text = question.toLowerCase().trim().replace(/[’‘]/g, "'");
  if (/\b(?:password|credentials|api key|secret key)\b/.test(text)) return "other";
  if (/\b(?:who are you|about (?:you|autonodeai)|your company|sitecore partner)\b/.test(text)) return "about";
  const sitecore = /\b(?:sitecore(?:ai)?|xm cloud|jss|sxa|experience edge|glass\.mapper)\b/.test(text);
  const sitecoreContext = sitecore || (previous !== undefined && ["migration", "sitecore", "mvc", "publishing"].includes(previous));
  if (/\b(?:404|not found|stale content|not publishing|not published|publishing issue|preview issue|routing issue)\b/.test(text) && sitecoreContext) return "publishing";
  if (/\b(?:cost|pricing|price|budget|estimate|quotation|quote|how much|charges?)\b/.test(text)) return "estimate";
  if (/\b(?:timeline|duration|how long|how many (?:days|weeks|months)|delivery time|time frame)\b/.test(text)) return "timeline";
  if (sitecoreContext && /\b(?:mvc|glass\.mapper)\b/.test(text) && /\b(?:next(?:\.js|js)?|headless|migrat\w*|react)\b/.test(text)) return "mvc";
  if (/\b(?:sitecoreai|xm cloud)\b/.test(text) || (sitecoreContext && /\bmigrat\w*\b/.test(text))) return "migration";
  if (/\b(?:chatbots?|chat assistants?|rag)\b/.test(text)) return "chatbot";
  if (sitecore) return "sitecore";
  if (/\b(?:headless|next[. ]?js|contentful|strapi|wordpress)\b/.test(text)) return "headless";
  if (/\b(?:review|seo|performance|speed|accessibility|audit)\b/.test(text)) return "website";
  if (/\b(?:project|contact|enquir(?:e|y)|consultation|book a call|talk to|hire|human)\b/.test(text)) return "project";
  if (/^(?:what about|tell me more|more details|can you explain|how does it work)\??$/.test(text) && previous && previous !== "other") return previous;
  return "other";
}

export function enquiryKind(topic: Topic | undefined, context: Topic | undefined): "migration" | "website" | "project" {
  const relevant = topic === "estimate" || topic === "timeline" ? context : topic;
  if (relevant === "migration" || relevant === "mvc") return "migration";
  if (relevant === "website") return "website";
  return "project";
}
