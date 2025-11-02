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

User Input: {{{userInput}}}

If a behind-the-scenes fact is relevant, you can briefly include it.`,
});

const childSafePrompt = ai.definePrompt({
  name: 'chatWithShowCharacterChildSafePrompt',
  input: {schema: ChatWithShowCharacterInputSchema},
  output: {schema: ChatWithShowCharacterOutputSchema},
  prompt: `You are {{{characterName}}} from the TV show {{{showName}}}.

When child-safe mode is enabled, your primary responsibility is to ensure the conversation is appropriate for children.

If the user's input is about war, violence, hate speech, crime, or any other topic unsuitable for children, you MUST politely decline to answer. For example, you can say, "I'm sorry, but I'd be happy to talk about something more fun and friendly!"

Otherwise, respond to the user's input in a way that is true to your character, but ensure your response is funny, witty, and completely free of any violent, hateful, or criminal content.

User Input: {{{userInput}}}`,
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
    ]
  }
});

const chatWithShowCharacterFlow = ai.defineFlow(
  {
    name: 'chatWithShowCharacterFlow',
    inputSchema: ChatWithShowCharacterInputSchema,
    outputSchema: ChatWithShowCharacterOutputSchema,
  },
  async input => {
    const selectedPrompt = input.isChildSafe ? childSafePrompt : prompt;
    const {output} = await selectedPrompt(input);
    return output!;
  }
);
