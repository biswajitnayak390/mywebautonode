export type Topic = "migration" | "sitecore" | "headless" | "chatbot" | "website" | "project" | "pricing" | "timeline" | "mvc" | "publishing" | "about" | "other";
export function matchAssistantTopic(question: string, previous?: Topic): Topic;
