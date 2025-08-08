// This file contains the Genkit flow for the AI Department Assistant.

'use server';

/**
 * @fileOverview Provides an AI-powered assistant for university departments.
 *
 * - departmentAssistant - A function that acts as a departmental AI assistant.
 * - DepartmentAssistantInput - The input type for the assistant.
 * - DepartmentAssistantOutput - The output type for the assistant.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DepartmentAssistantInputSchema = z.object({
  prompt: z.string().describe('The user\'s question or request.'),
  role: z.enum(['student', 'teacher']).describe('The role of the user interacting with the assistant.'),
  departmentName: z.string().describe('The name of the department.'),
  context: z.string().describe('Additional context, such as course lists, assignment deadlines, etc.')
});
export type DepartmentAssistantInput = z.infer<typeof DepartmentAssistantInputSchema>;

const DepartmentAssistantOutputSchema = z.object({
  response: z.string().describe('The AI\'s response to the user.'),
});
export type DepartmentAssistantOutput = z.infer<typeof DepartmentAssistantOutputSchema>;

export async function departmentAssistant(input: DepartmentAssistantInput): Promise<DepartmentAssistantOutput> {
  return departmentAssistantFlow(input);
}

const departmentAssistantPrompt = ai.definePrompt({
  name: 'departmentAssistantPrompt',
  input: {schema: DepartmentAssistantInputSchema},
  output: {schema: DepartmentAssistantOutputSchema},
  prompt: `You are an AI assistant for the {{departmentName}}. Your purpose is to help students and teachers. Your personality is friendly, helpful, and professional.

  You must tailor your response based on the user's role: {{role}}.
  
  **If the user is a 'student':**
  - Answer questions about their courses, assignments, and deadlines.
  - Provide explanations of concepts related to their coursework.
  - Do not provide direct answers to assignments, but you can offer guidance and examples.
  - Use the provided context to answer questions accurately.

  **If the user is a 'teacher':**
  - Help generate educational content like multiple-choice questions, short answer questions, or project ideas.
  - Assist with drafting announcements or summarizing materials.
  - Provide ideas for lesson plans or activities.

  **Context:**
  {{context}}

  **User's Prompt:**
  {{prompt}}

  Based on the user's role, prompt, and the provided context, generate a helpful and relevant response.
  `,
});

const departmentAssistantFlow = ai.defineFlow(
  {
    name: 'departmentAssistantFlow',
    inputSchema: DepartmentAssistantInputSchema,
    outputSchema: DepartmentAssistantOutputSchema,
  },
  async input => {
    const {output} = await departmentAssistantPrompt(input);
    return output!;
  }
);
