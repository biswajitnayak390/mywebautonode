// Deterministic intent matching. No network requests or customer data storage.
export function matchAssistantTopic(question, previous) {
  const q = question.toLowerCase().trim().replace(/[’‘]/g, "'");
  if (/\b(?:password|credentials|api key|secret key)\b/.test(q)) return "other";
  const sitecore = /\b(?:sitecore(?:ai)?|jss|sxa|xm cloud|experience edge|glass\.mapper)\b/.test(q);
  if (/\b(?:who are you|about (?:you|autonodeai)|your company|sitecore partner)\b/.test(q)) return "about";
  if (/\b(?:price|pricing|cost|budget|quote|estimate|how much|rates?)\b/.test(q)) return "pricing";
  if (/\b(?:how long|timeline|duration|time frame|timeframe|schedule|how many weeks)\b/.test(q)) return "timeline";
  if (/\b(?:404|stale content|not publishing|publishing (?:issue|error|problem)|preview (?:issue|error|problem))\b/.test(q) && (sitecore || /\bnext[. ]?js\b/.test(q) || ["sitecore","mvc","migration","publishing"].includes(previous))) return "publishing";
  if ((sitecore || previous === "migration" || previous === "sitecore") && /\b(?:mvc|glass\.mapper)\b/.test(q) && /\b(?:next[. ]?js|headless|migrat\w*|moderniz\w*)\b/.test(q)) return "mvc";
  if (/\b(?:xm cloud|sitecoreai)\b/.test(q) || (sitecore && /\bmigrat\w*\b/.test(q)) || /\bmigration (?:review|assessment|pilot)\b/.test(q)) return "migration";
  if (/\b(?:website review|seo|performance|page speed|accessibility|core web vitals)\b/.test(q)) return "website";
  if (sitecore) return "sitecore";
  if (/\b(?:chatbots?|chat assistants?|rag|ai integrations?)\b/.test(q)) return "chatbot";
  if (/\b(?:headless|next[. ]?js|contentful|strapi|wordpress)\b/.test(q)) return "headless";
  if (/\b(?:contact|project|enquir(?:e|y)|consultation|talk to|human|book a call)\b/.test(q)) return "project";
  if (/^(?:what about|tell me more|more details|can you explain|how does it work)\??$/.test(q) && previous && previous !== "other") return previous;
  return "other";
}
