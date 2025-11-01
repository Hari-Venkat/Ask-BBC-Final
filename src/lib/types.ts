import type { ExplainNewsTopicOutput } from "@/ai/flows/explain-news-topic";
import type { ChatWithShowCharacterOutput } from "@/ai/flows/chat-with-show-character";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string | ExplainNewsTopicOutput | ChatWithShowCharacterOutput;
  isLoading?: boolean;
};
