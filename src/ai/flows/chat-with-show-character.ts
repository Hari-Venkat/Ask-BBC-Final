'use server';

/**
 * @fileOverview A flow for chatting with a character from a TV show.
 *
 * - chatWithShowCharacter - A function that allows users to chat with a character from their favorite show.
 * - ChatWithShowCharacterInput - The input type for the chatWithShowCharacter function.
 * - ChatWithShowCharacterOutput - The return type for the chatWithShowCharacter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithShowCharacterInputSchema = z.object({
  characterName: z.string().describe('The name of the character to chat with.'),
  userInput: z.string().describe('The user input to the character.'),
  showName: z.string().describe('The name of the TV show.'),
});
export type ChatWithShowCharacterInput = z.infer<typeof ChatWithShowCharacterInputSchema>;

const ChatWithShowCharacterOutputSchema = z.object({
  characterResponse: z.string().describe('The character response to the user input.'),
  behindTheScenesFact: z.string().optional().describe('A behind-the-scenes fact related to the show or character.'),
});
export type ChatWithShowCharacterOutput = z.infer<typeof ChatWithShowCharacterOutputSchema>;

export async function chatWithShowCharacter(input: ChatWithShowCharacterInput): Promise<ChatWithShowCharacterOutput> {
  return chatWithShowCharacterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithShowCharacterPrompt',
  input: {schema: ChatWithShowCharacterInputSchema},
  output: {schema: ChatWithShowCharacterOutputSchema},
  prompt: `You are an AI assistant designed to help users chat with characters from their favorite TV shows.

You will answer as the character, and provide behind-the-scenes facts about the show when appropriate.

Character Name: {{{characterName}}}
Show Name: {{{showName}}}
User Input: {{{userInput}}}

Respond in character. If a behind-the-scenes fact is relevant, include it at the end of your response.`,
});

const chatWithShowCharacterFlow = ai.defineFlow(
  {
    name: 'chatWithShowCharacterFlow',
    inputSchema: ChatWithShowCharacterInputSchema,
    outputSchema: ChatWithShowCharacterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
