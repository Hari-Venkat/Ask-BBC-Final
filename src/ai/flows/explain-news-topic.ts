'use server';

/**
 * @fileOverview A news topic explanation AI agent.
 *
 * - explainNewsTopic - A function that handles the news topic explanation process.
 * - ExplainNewsTopicInput - The input type for the explainNewsTopic function.
 * - ExplainNewsTopicOutput - The return type for the explainNewsTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainNewsTopicInputSchema = z.object({
  topic: z.string().describe('The news topic to explain.'),
  isChildSafe: z.boolean().optional().describe('Whether to enable child-safe mode.'),
});
export type ExplainNewsTopicInput = z.infer<typeof ExplainNewsTopicInputSchema>;

const ExplainNewsTopicOutputSchema = z.object({
  summary: z.string().describe('A summary of the news topic based on BBC sources.'),
  citations: z.array(
    z.object({
      title: z.string().describe('The title of the BBC article or program.'),
      url: z.string().url().describe('The URL of the BBC article or program.'),
    })
  ).describe('A list of citations from BBC sources used in the summary.'),
});
export type ExplainNewsTopicOutput = z.infer<typeof ExplainNewsTopicOutputSchema>;

export async function explainNewsTopic(input: ExplainNewsTopicInput): Promise<ExplainNewsTopicOutput> {
  return explainNewsTopicFlow(input);
}

const explainNewsTopicPrompt = ai.definePrompt({
  name: 'explainNewsTopicPrompt',
  input: {schema: ExplainNewsTopicInputSchema},
  output: {schema: ExplainNewsTopicOutputSchema},
  prompt: `You are the BBC Explainer, a helpful assistant that provides clear and concise background on complex news topics using only BBC sources.

  Please provide a neutral, objective, and factual explanation of the following topic. Be brief and to the point.

  Topic: {{{topic}}}

  Every key fact in your summary must have a clear, readable citation (a link) to the BBC article or program it came from.

  Output a JSON object with a summary field and a citations array.
  `,
});


const explainNewsTopicChildSafePrompt = ai.definePrompt({
  name: 'explainNewsTopicChildSafePrompt',
  input: {schema: ExplainNewsTopicInputSchema},
  output: {schema: ExplainNewsTopicOutputSchema},
  prompt: `You are the BBC Explainer, a helpful assistant that provides clear background on news topics for a younger audience, using only BBC sources.

  When child-safe mode is enabled, your primary responsibility is to protect children from inappropriate content.
  
  If the topic is about war, violence, hate speech, crime, or any other subject unsuitable for children, you MUST politely decline to provide an explanation. In the 'summary' field, you should state: "I'm sorry, but I cannot provide an explanation on this topic. It may not be suitable for all audiences." The 'citations' field should be an empty array.

  For all other topics, provide a neutral, objective, and factual explanation. Your explanation must be free of any violent, hateful, or criminal content.

  Topic: {{{topic}}}

  Every key fact in your summary must have a clear, readable citation (a link) to the BBC article or program it came from.

  Output a JSON object with a summary field and a citations array.
  `,
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
    ]
  }
});

const explainNewsTopicFlow = ai.defineFlow(
  {
    name: 'explainNewsTopicFlow',
    inputSchema: ExplainNewsTopicInputSchema,
    outputSchema: ExplainNewsTopicOutputSchema,
  },
  async input => {
    const selectedPrompt = input.isChildSafe ? explainNewsTopicChildSafePrompt : explainNewsTopicPrompt;
    const {output} = await selectedPrompt(input);
    return output!;
  }
);
