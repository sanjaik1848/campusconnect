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
  // IMPORTANT: For security reasons, browsers do not allow websites to directly access a user's
  // local private IP address (e.g., 192.168.1.5 or 172.16.58.189). 
  // The 'x-forwarded-for' header will typically show the public IP of the network, not the specific
  // local address assigned by a Wi-Fi router.
  // Therefore, this method is not reliable for verifying if a student is on a specific classroom Wi-Fi network.
  // A robust solution would require a different network architecture, which is beyond the scope of this application.
  // We will return a placeholder value.
  const ip = (requestHeaders.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim();
  // Returning a mocked local IP for demonstration purposes as the public IP is not useful here.
  return "172.16.58.189"; 
}

export async function checkAttendanceAction(input: CheckAttendanceInput): Promise<{ isValid: boolean; reason: string; }> {
  // We are fetching the IP here again, but in a real-world scenario with the browser limitation,
  // this check would need to be re-architected.
  const studentIpAddress = await getStudentIpAddress();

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
