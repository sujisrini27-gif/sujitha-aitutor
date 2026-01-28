'use server';

/**
 * @fileOverview A flow to generate a personalized session request message using AI.
 *
 * - generateSessionRequest - A function that generates a personalized session request message.
 * - SessionRequestInput - The input type for the generateSessionRequest function.
 * - SessionRequestOutput - The return type for the generateSessionRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SessionRequestInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  tutorName: z.string().describe('The name of the tutor.'),
  subject: z.string().describe('The subject for the tutoring session.'),
  learningGoals: z.string().describe('The learning goals for the session.'),
  studentLearningHistory: z.string().optional().describe('The student\'s learning history and preferences.'),
});
export type SessionRequestInput = z.infer<typeof SessionRequestInputSchema>;

const SessionRequestOutputSchema = z.object({
  sessionRequestMessage: z.string().describe('A personalized session request message for the tutor.'),
});
export type SessionRequestOutput = z.infer<typeof SessionRequestOutputSchema>;

export async function generateSessionRequest(input: SessionRequestInput): Promise<SessionRequestOutput> {
  return generateSessionRequestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sessionRequestPrompt',
  input: {schema: SessionRequestInputSchema},
  output: {schema: SessionRequestOutputSchema},
  prompt: `You are an AI assistant helping students to write personalized session request messages to their tutors.

  Compose a message to {{tutorName}} for a tutoring session in {{subject}}.
  The student's name is {{studentName}}.
  The student wants to cover the following learning goals: {{learningGoals}}.
  {% if studentLearningHistory %}Here's some background on the student's learning history and preferences: {{studentLearningHistory}}.{% endif %}
  The message should be polite, clear, and concise.
  `,
});

const generateSessionRequestFlow = ai.defineFlow(
  {
    name: 'generateSessionRequestFlow',
    inputSchema: SessionRequestInputSchema,
    outputSchema: SessionRequestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
