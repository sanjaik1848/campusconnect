'use server';

import { validateAttendance, ValidateAttendanceInput } from '@/ai/flows/validate-attendance';
import { headers } from 'next/headers';

type CheckAttendanceInput = {
  photoDataUri: string;
  locationData: string;
  // In a real app, you'd fetch this from your database for the student's current class
  classroomIpAddress: string; 
};

export async function getStudentIpAddress(): Promise<string> {
  const requestHeaders = headers();
  return (requestHeaders.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim();
}

export async function checkAttendanceAction(input: CheckAttendanceInput): Promise<{ isValid: boolean; reason: string; }> {
  const requestHeaders = headers();
  // This will get the user's IP address from the request headers. 
  // Note: This may not be 100% reliable in all network configurations (e.g., proxies).
  const studentIpAddress = (requestHeaders.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim();

  console.log("Validating attendance for IP:", studentIpAddress);
  console.log("Classroom IP:", input.classroomIpAddress);
  
  try {
    const validationInput: ValidateAttendanceInput = {
      ...input,
      studentIpAddress,
    };
    const result = await validateAttendance(validationInput);
    return result;
  } catch (error) {
    console.error('Error in checkAttendanceAction:', error);
    if (error instanceof Error) {
      return { isValid: false, reason: `An error occurred: ${error.message}` };
    }
    return { isValid: false, reason: 'An unknown error occurred during validation.' };
  }
}
