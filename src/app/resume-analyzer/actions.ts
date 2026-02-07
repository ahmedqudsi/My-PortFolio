'use server';

import {
  getResumeImprovementSuggestions,
  type ResumeImprovementSuggestionsInput,
} from '@/ai/flows/resume-improvement-suggestions';

export async function getResumeImprovementSuggestionsAction(
  input: ResumeImprovementSuggestionsInput
) {
  try {
    const result = await getResumeImprovementSuggestions(input);
    return result;
  } catch (error) {
    console.error('Error in getResumeImprovementSuggestionsAction:', error);
    throw new Error('Failed to get resume suggestions from AI flow.');
  }
}
