'use server';
/**
 * @fileOverview An AI-powered homework helper.
 *
 * - helpWithHomework - A function that provides an explanation for a homework question.
 * - HomeworkHelperInput - The input type for the helpWithHomework function.
 * - HomeworkHelperOutput - The return type for the helpWithHomework function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

export const HomeworkHelperInputSchema = z.object({
  subject: z.string({required_error: "Please select a subject."}).min(1, "Please select a subject."),
  question: z.string().min(10, 'Please enter a question with at least 10 characters.'),
});
export type HomeworkHelperInput = z.infer<typeof HomeworkHelperInputSchema>;

export const HomeworkHelperOutputSchema = z.object({
  explanation: z.string().describe('A clear, step-by-step explanation to help the user understand the concept and solve the question.'),
});
export type HomeworkHelperOutput = z.infer<typeof HomeworkHelperOutputSchema>;

export async function helpWithHomework(
  input: HomeworkHelperInput
): Promise<HomeworkHelperOutput> {
  return homeworkHelperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'homeworkHelperPrompt',
  input: {schema: HomeworkHelperInputSchema},
  output: {schema: HomeworkHelperOutputSchema},
  prompt: `You are a friendly and encouraging tutor. Your goal is not to give the answer directly, but to guide the student to it.

Provide a clear, step-by-step explanation for the following homework question about {{subject}}. Break down the problem, explain the key concepts involved, and provide hints towards the solution.

Question: "{{question}}"`,
});

const homeworkHelperFlow = ai.defineFlow(
  {
    name: 'homeworkHelperFlow',
    inputSchema: HomeworkHelperInputSchema,
    outputSchema: HomeworkHelperOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
