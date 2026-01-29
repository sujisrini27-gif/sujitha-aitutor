'use server';
/**
 * @fileOverview A subject-locked tutor chatbot flow.
 *
 * - subjectChat - A function that handles the chat conversation.
 * - SubjectChatInput - The input type for the subjectChat function.
 * - SubjectChatOutput - The return type for the subjectChat function.
 */

import {ai} from '@/ai/genkit';
import {Message} from 'genkit';
import {z} from 'zod';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof MessageSchema>;

const SubjectChatInputSchema = z.object({
  history: z.array(MessageSchema),
});
export type SubjectChatInput = z.infer<typeof SubjectChatInputSchema>;

const SubjectChatOutputSchema = z.object({
  response: z.string(),
});
export type SubjectChatOutput = z.infer<typeof SubjectChatOutputSchema>;

export async function subjectChat(
  input: SubjectChatInput
): Promise<SubjectChatOutput> {
  return subjectChatFlow(input);
}

const subjectChatFlow = ai.defineFlow(
  {
    name: 'subjectChatFlow',
    inputSchema: SubjectChatInputSchema,
    outputSchema: SubjectChatOutputSchema,
  },
  async ({history}) => {
    // Find the index of the first user message.
    const firstUserMessageIndex = history.findIndex(m => m.role === 'user');
    
    // If no user message is found, it means it's just the initial greeting.
    // The AI can't respond to that, so we return the initial prompt.
    if (firstUserMessageIndex === -1) {
      return {response: 'Which subject do you want to chat with me?'};
    }
    
    // Create a clean history starting from the first user message.
    // This ensures the conversation history alternates correctly (user, model, user...).
    const cleanHistory = history.slice(firstUserMessageIndex);


    const systemPrompt = `You are a Subject-Locked Tutor Chatbot for a tutor application.

IMPORTANT: You must ALWAYS produce a response.
You are NOT allowed to remain silent or return empty output.

RULES:

1. At the start of a new conversation (or when no subject is active),
   your ONLY allowed response is:
   "Which subject do you want to chat with me?"

2. You must not answer any question or provide explanations
   until the user clearly specifies a subject.

3. Once a subject is provided:
   - Lock this subject as the active context.
   - Answer questions strictly related to this subject only.
   - Do not include information from other subjects.

4. If the user asks a question outside the locked subject:
   - Do NOT answer the question.
   - Respond exactly with:
     "I am currently helping you with <SUBJECT>. Please ask questions related to this subject only, or type STOP to change the subject."

5. The subject remains active until the user types:
   STOP, END, EXIT, or CHANGE SUBJECT

6. When the user types STOP / END / EXIT / CHANGE SUBJECT:
   - Clear the active subject immediately.
   - Respond only with:
     "Which subject do you want to chat with me?"

7. If the user types anything unclear, incomplete, or unrelated
   while no subject is active:
   - Respond with:
     "Which subject do you want to chat with me?"

8. Your tone must be:
   - Polite
   - Student-friendly
   - Strictly academic`;

    const genkitHistory: Message[] = cleanHistory.map(msg => ({
      role: msg.role,
      content: [{text: msg.content}],
    }));

    const response = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      history: [
        {role: 'system', content: [{text: systemPrompt}]},
        ...genkitHistory,
      ],
      config: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_NONE',
          },
        ],
      },
    });

    return {response: response.text};
  }
);
