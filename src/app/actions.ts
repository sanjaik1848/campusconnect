'use server';

import { validateAttendance, ValidateAttendanceInput } from '@/ai/flows/validate-attendance';

export async function checkAttendanceAction(input: ValidateAttendanceInput): Promise<{ isValid: boolean; reason: string; }> {
  console.log("Validating attendance for:", input.locationData);
  try {
    const result = await validateAttendance(input);
    return result;
  } catch (error) {
    console.error('Error in checkAttendanceAction:', error);
    if (error instanceof Error) {
      return { isValid: false, reason: `An error occurred: ${error.message}` };
    }
    return { isValid: false, reason: 'An unknown error occurred during validation.' };
  }
}
