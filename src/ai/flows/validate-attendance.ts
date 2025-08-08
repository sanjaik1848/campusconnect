// This file contains the Genkit flow for validating attendance using eye movement analysis.

'use server';

/**
 * @fileOverview Validates student attendance by analyzing eye movement in a photo.
 *
 * - validateAttendance - A function that handles the attendance validation process.
 * - ValidateAttendanceInput - The input type for the validateAttendance function.
 * - ValidateAttendanceOutput - The return type for the validateAttendance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateAttendanceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the student, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  locationData: z.string().describe('The GPS location data of the student.'),
});
export type ValidateAttendanceInput = z.infer<typeof ValidateAttendanceInputSchema>;

const ValidateAttendanceOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the attendance is valid or not based on eye movement and location.'),
  reason: z.string().describe('The reason for the validation result.'),
});
export type ValidateAttendanceOutput = z.infer<typeof ValidateAttendanceOutputSchema>;

export async function validateAttendance(input: ValidateAttendanceInput): Promise<ValidateAttendanceOutput> {
  return validateAttendanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateAttendancePrompt',
  input: {schema: ValidateAttendanceInputSchema},
  output: {schema: ValidateAttendanceOutputSchema},
  prompt: `You are an AI assistant that validates student attendance based on a photo and location data.

  Analyze the student's photo (using the media tag) to determine if their eye movement suggests they are actively present and not cheating (e.g., looking away, eyes closed).
  Also, check the location data to ensure the student is within the designated classroom area.

  Based on your analysis, determine if the attendance is valid.

  Photo: {{media url=photoDataUri}}
  Location Data: {{locationData}}
  `,
});

const validateAttendanceFlow = ai.defineFlow(
  {
    name: 'validateAttendanceFlow',
    inputSchema: ValidateAttendanceInputSchema,
    outputSchema: ValidateAttendanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
