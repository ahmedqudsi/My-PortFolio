'use server';

/**
 * @fileOverview An AI agent that provides resume improvement suggestions based on a job description.
 *
 * - getResumeImprovementSuggestions - A function that analyzes a job description and resume, providing suggestions on how to improve the resume.
 * - ResumeImprovementSuggestionsInput - The input type for the getResumeImprovementSuggestions function.
 * - ResumeImprovementSuggestionsOutput - The return type for the getResumeImprovementSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeImprovementSuggestionsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description for the position being applied for.'),
  resumeText: z.string().describe('The text content of the resume.'),
});
export type ResumeImprovementSuggestionsInput = z.infer<
  typeof ResumeImprovementSuggestionsInputSchema
>;

const ResumeImprovementSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of suggestions on how to improve the resume to better match the job description.'
    ),
});
export type ResumeImprovementSuggestionsOutput = z.infer<
  typeof ResumeImprovementSuggestionsOutputSchema
>;

export async function getResumeImprovementSuggestions(
  input: ResumeImprovementSuggestionsInput
): Promise<ResumeImprovementSuggestionsOutput> {
  return resumeImprovementSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resumeImprovementSuggestionsPrompt',
  input: {schema: ResumeImprovementSuggestionsInputSchema},
  output: {schema: ResumeImprovementSuggestionsOutputSchema},
  prompt: `You are a resume expert. Analyze the job description and the resume and provide suggestions on how to improve the resume to better match the job description. Highlight missing skills or experience.

Job Description: {{{jobDescription}}}

Resume:
{{{resumeText}}}`,
});

const resumeImprovementSuggestionsFlow = ai.defineFlow(
  {
    name: 'resumeImprovementSuggestionsFlow',
    inputSchema: ResumeImprovementSuggestionsInputSchema,
    outputSchema: ResumeImprovementSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
