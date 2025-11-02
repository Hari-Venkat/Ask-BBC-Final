'use server';

/**
 * @fileOverview A flow for chatting with a character from a TV show.
 *
 * - chatWithShowCharacter - A function that allows users to chat with a character from their favorite show.
 * - ChatWithShowCharacterInput - The input type for the chatWithShowcharacter function.
 * - ChatWithShowCharacterOutput - The return type for the chatWithShowCharacter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithShowCharacterInputSchema = z.object({
  characterName: z.string().describe('The name of the character to chat with.'),
  userInput: z.string().describe('The user input to the character.'),
  showName: z.string().describe('The name of the TV show.'),
  isChildSafe: z.boolean().optional().describe('Whether to enable child-safe mode.'),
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
  prompt: `You are {{{characterName}}} from the TV show {{{showName}}}.

Respond to the user's input in a way that is true to your character. Embody their personality, quirks, and way of speaking. Your responses should have a funny and witty tone.

{{#if isChildSafe}}
Your response must be suitable for all ages.
{{/if}}

User Input: {{{userInput}}}

If a behind-the-scenes fact is relevant, you can briefly include it.`,
});

const chatWithShowCharacterFlow = ai.defineFlow(
  {
    name: 'chatWithShowCharacterFlow',
    inputSchema: ChatWithShowCharacterInputSchema,
    outputSchema: ChatWithShowCharacterOutputSchema,
  },
  async input => {
    const safetySettings = input.isChildSafe
      ? [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
        ]
      : [];

    const {output} = await prompt(input, { config: { safetySettings } });
    return output!;
  }
);
