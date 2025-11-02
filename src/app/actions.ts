"use server";

import {
  chatWithShowCharacter,
  type ChatWithShowCharacterInput,
  type ChatWithShowCharacterOutput,
} from "@/ai/flows/chat-with-show-character";
import {
  explainNewsTopic,
  type ExplainNewsTopicInput,
  type ExplainNewsTopicOutput,
} from "@/ai/flows/explain-news-topic";

export async function getExplanation(
  input: ExplainNewsTopicInput
): Promise<ExplainNewsTopicOutput> {
  try {
    const output = await explainNewsTopic(input);
    return output;
  } catch (error) {
    console.error("Error in getExplanation:", error);
    // Re-throwing a generic error to be handled by the client UI (e.g., a toast).
    throw new Error("An error occurred while fetching the explanation.");
  }
}

export async function getCharacterResponse(
  input: ChatWithShowCharacterInput
): Promise<ChatWithShowCharacterOutput> {
  try {
    const output = await chatWithShowCharacter(input);
    return output;
  } catch (error) {
    console.error("Error in getCharacterResponse:", error);
    throw new Error("An error occurred while fetching the character response.");
  }
}
