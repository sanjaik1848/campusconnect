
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
  referencePhotoDataUri: z
    .string()
    .describe(
        "The student's reference photo from their profile, as a data URI for face matching."
    ),
  locationData: z.string().describe('The GPS location data of the student.'),
  studentIpAddress: z.string().describe("The student's current public IP address."),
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

  Your primary tasks are:
  1.  **Face Recognition**: Compare the live photo with the student's reference photo. They must be the same person.
  2.  **Liveness Check**: Analyze the student's live photo to ensure it's a live person and not a static image. Check for eye movement, blinking, or other signs of life. This is a critical step.
  3.  **Location & Geofence Check**: Compare the student's GPS location with the classroom's geofence. The student must be within the defined radius.
  4.  **IP Address Verification (Secondary)**: Compare the student's public IP address with the classroom's expected IP. This is a secondary check and should not be the sole reason for failure, especially if face, liveness, and location are valid.

  **Validation Logic:**
  - The attendance is **INVALID** if the Face Recognition fails.
  - The attendance is **INVALID** if the Liveness Check fails.
  - The attendance is **INVALID** if the Location & Geofence check fails.
  - If all primary checks (Face, Liveness, Location) pass, the attendance is **VALID**.

  **Input Data:**
  - Live Photo: {{media url=photoDataUri}}
  - Reference Photo (for Face ID): {{media url=referencePhotoDataUri}}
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
