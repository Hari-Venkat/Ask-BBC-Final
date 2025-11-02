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

  Please provide a neutral, objective, and factual explanation of the following topic. Be brief and to the point. Be extremely careful with sensitive topics:
  
  Topic: {{{topic}}}

  Every key fact in your summary must have a clear, readable citation (a link) to the BBC article or program it came from.

  Output a JSON object with a summary field and a citations array.
  `,
});

const explainNewsTopicFlow = ai.defineFlow(
  {
    name: 'explainNewsTopicFlow',
    inputSchema: ExplainNewsTopicInputSchema,
    outputSchema: ExplainNewsTopicOutputSchema,
  },
  async input => {
    const {output} = await explainNewsTopicPrompt(input);
    return output!;
  }
);
