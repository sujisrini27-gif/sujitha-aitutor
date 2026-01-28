'use server';

/**
 * @fileOverview An AI agent that suggests tutors based on a student's learning history and preferences.
 *
 * - suggestTutors - A function that handles the tutor suggestion process.
 * - AISuggestTutorsInput - The input type for the suggestTutors function.
 * - AISuggestTutorsOutput - The return type for the suggestTutors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISuggestTutorsInputSchema = z.object({
  learningHistory: z
    .string()
    .describe(
      'A detailed history of the student’s learning experiences, including subjects studied, grades achieved, and any specific learning challenges or preferences.'
    ),
  preferences: z
    .string()
    .describe(
      'The student’s preferences for a tutor, such as preferred teaching style, personality, and any specific qualifications they are looking for.'
    ),
});
export type AISuggestTutorsInput = z.infer<typeof AISuggestTutorsInputSchema>;

const AISuggestTutorsOutputSchema = z.object({
  suggestedTutors: z
    .array(z.string())
    .describe(
      'A list of tutor profiles (names, IDs, or links) that the AI recommends based on the student’s learning history and preferences.'
    ),
  reasoning: z
    .string()
    .describe(
      'A brief explanation of why each tutor was suggested, highlighting the match between the student’s needs and the tutor’s qualifications.'
    ),
});
export type AISuggestTutorsOutput = z.infer<typeof AISuggestTutorsOutputSchema>;

export async function suggestTutors(
  input: AISuggestTutorsInput
): Promise<AISuggestTutorsOutput> {
  return suggestTutorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTutorsPrompt',
  input: {schema: AISuggestTutorsInputSchema},
  output: {schema: AISuggestTutorsOutputSchema},
  prompt: `You are an AI tutor recommendation system. You will receive a student's learning history and preferences, and you will suggest a list of tutors that would be a good fit for the student.\n\nLearning History: {{{learningHistory}}}\nPreferences: {{{preferences}}}\n\nSuggest the best tutors for the student, and explain your reasoning for each tutor. Return the list of suggested tutors and the reasoning in the format specified by the output schema.`,
});

const suggestTutorsFlow = ai.defineFlow(
  {
    name: 'suggestTutorsFlow',
    inputSchema: AISuggestTutorsInputSchema,
    outputSchema: AISuggestTutorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
