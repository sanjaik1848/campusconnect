// This file contains the Genkit flow for validating attendance using eye movement analysis.

'use server';

/**
 * @fileOverview Validates student attendance by analyzing eye movement in a photo and verifying IP address.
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
  studentIpAddress: z.string().describe("The student's current local IP address (this is a mocked value for demonstration)."),
  classroomIpAddress: z.string().describe("The classroom's expected local IP address (or Gateway IP)."),
  classroomId: z.string().describe("The ID of the classroom the student should be in."),
  classroomGeofence: z.string().describe("The classroom's geofence data (e.g., 'Lat,Lon,RadiusMeters')."),
});
export type ValidateAttendanceInput = z.infer<typeof ValidateAttendanceInputSchema>;

const ValidateAttendanceOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the attendance is valid or not based on eye movement, location, and IP address.'),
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
  prompt: `You are an AI assistant that validates student attendance based on a photo, location data, IP address, and classroom geofence.

  1.  **Analyze the student's photo**: Determine if their eye movement suggests they are actively present and looking at the camera, not just a static photo. This is the most important factor.
  2.  **Check Location & Geofence**: Compare the student's location with the classroom's geofence. The student must be within the geofence radius.
  3.  **Verify the IP Address**: Compare the student's IP address with the classroom's expected IP address. They should ideally be on the same subnet. For example, if the classroom IP is '172.16.58.100', a valid student IP would be '172.16.58.189'. An IP like '192.168.1.5' would be invalid. NOTE: The student's IP is a mocked value for demonstration purposes, so treat this as a secondary check. Do not fail the attendance if the photo and location are good but the IP does not match.

  Based on your analysis of all three points (Photo, Geofence, and IP Address), determine if the attendance is valid. If the photo analysis or geofence check fails, the attendance is invalid regardless of other factors.

  - Photo: {{media url=photoDataUri}}
  - Student's Location Data: {{locationData}}
  - Classroom's Geofence: {{classroomGeofence}}
  - Student's IP Address: {{studentIpAddress}}
  - Classroom's IP Address: {{classroomIpAddress}}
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
