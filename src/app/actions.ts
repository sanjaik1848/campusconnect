
'use server';

import { validateAttendance, ValidateAttendanceInput } from '@/ai/flows/validate-attendance';
import { departmentAssistant, DepartmentAssistantInput, DepartmentAssistantOutput } from '@/ai/flows/department-assistant-flow';
import { generateTimetable } from '@/ai/flows/generate-timetable-flow';
import type { GenerateTimetableInput, GenerateTimetableOutput } from '@/ai/schemas';
import { headers } from 'next/headers';
import { courses, teachers, departments, notifications, classrooms, assignments, studentDetails, campusZones } from '@/lib/data';

type CheckAttendanceInput = {
  photoDataUri: string;
  locationData: string;
  // In a real app, you'd fetch this from your database for the student's current class
  classroomId: string;
};

export async function getStudentIpAddress(): Promise<string> {
  const requestHeaders = headers();
  // IMPORTANT: For security reasons, browsers do not allow websites to directly access a user's
  // local private IP address (e.g., 192.168.1.5 or 172.16.58.189). 
  // The 'x-forwarded-for' header will typically show the public IP of the network, not the specific
  // local address assigned by a Wi-Fi router.
  // Therefore, this method is not reliable for verifying if a student is on a specific classroom Wi-Fi network.
  // A robust solution would require a different network architecture, which is beyond the scope of this application.
  // We will return a placeholder value for demonstration.
  const ip = (requestHeaders.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim();
  // Returning a mocked local IP for demonstration purposes as the public IP is not useful here.
  return "172.16.58.189"; 
}

// Helper function to check if a point is inside a circle (geofence)
const isInsideGeofence = (studentLocation: string, geofence: string): boolean => {
    try {
        const [studentLat, studentLon] = studentLocation.split(',').map(s => parseFloat(s.replace(/Lat: |Lon: /g, '')));
        const [fenceLat, fenceLon, radiusMeters] = geofence.split(',').map(parseFloat);

        const toRadians = (deg: number) => deg * Math.PI / 180;
        const R = 6371e3; // Earth's radius in meters

        const dLat = toRadians(studentLat - fenceLat);
        const dLon = toRadians(studentLon - fenceLon);

        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(toRadians(fenceLat)) * Math.cos(toRadians(studentLat)) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c; // in meters

        return distance <= radiusMeters;
    } catch (e) {
        console.error("Error checking geofence:", e);
        return false; // Fail safe
    }
};

export async function checkAttendanceAction(input: CheckAttendanceInput): Promise<{ isValid: boolean; reason: string; }> {
  const studentIpAddress = await getStudentIpAddress();
  
  try {
    const classroom = classrooms.find(c => c.id === input.classroomId);
    if (!classroom) {
        throw new Error('Classroom configuration not found for attendance check.');
    }

    const validationInput: ValidateAttendanceInput = {
      photoDataUri: input.photoDataUri,
      locationData: input.locationData,
      studentIpAddress,
      classroomId: classroom.id,
      classroomIpAddress: classroom.ipAddress,
      classroomGeofence: classroom.geofence || 'not set',
    };
    const result = await validateAttendance(validationInput);

    if (!result.isValid) {
      // Find the course associated with the classroom
      const course = courses.find(c => c.classroomId === input.classroomId);
      if (course) {
        // Find the teacher for the course (mocked relationship)
        const teacher = teachers.find(t => t.subject.includes(course.department.split(' ')[0]));
        const department = departments.find(d => d.name === course.department);
        
        let reasonForNotification = result.reason;
        
        // If the failure is due to location, check against other campus zones
        if (result.reason.toLowerCase().includes('location') || result.reason.toLowerCase().includes('geofence')) {
            const locatedZone = campusZones.find(zone => isInsideGeofence(input.locationData, zone.geofence));
            if (locatedZone) {
                reasonForNotification = `Student not in class. Found in ${locatedZone.name}. Original reason: ${result.reason}`;
            }
        }

        if (teacher) {
           notifications.unshift({
                id: `notif-${Date.now()}`,
                recipientId: teacher.id,
                message: `Attendance failed for Alex Johnson in ${course.courseCode}. Reason: ${reasonForNotification}`,
                timestamp: new Date().toISOString(),
                read: false,
            });
        }
        if (department?.hodId) {
             notifications.unshift({
                id: `notif-${Date.now() + 1}`,
                recipientId: department.hodId,
                message: `Attendance alert for student Alex Johnson in ${course.courseCode} (${teacher?.name}). Reason: ${reasonForNotification}`,
                timestamp: new Date().toISOString(),
                read: false,
            });
        }
      }
    }


    return result;
  } catch (error) {
    console.error('Error in checkAttendanceAction:', error);
    if (error instanceof Error) {
      return { isValid: false, reason: `An error occurred: ${error.message}` };
    }
    return { isValid: false, reason: 'An unknown error occurred during validation.' };
  }
}

export async function departmentAssistantAction(input: Omit<DepartmentAssistantInput, 'context'>): Promise<DepartmentAssistantOutput> {
  const departmentalCourses = courses.filter(c => c.department === input.departmentName);
  const departmentalAssignments = assignments.filter(a => departmentalCourses.some(c => c.courseCode.startsWith(a.course)));
  
  const studentContext = `
    Student Name: ${studentDetails.name}
    Courses in Department: ${JSON.stringify(departmentalCourses.map(c => ({ name: c.name, code: c.courseCode })), null, 2)}
    Assignments in Department: ${JSON.stringify(departmentalAssignments.map(a => ({ title: a.title, course: a.course, dueDate: a.dueDate })), null, 2)}
  `;

  const teacherContext = `
    Courses in Department: ${JSON.stringify(departmentalCourses.map(c => ({ name: c.name, code: c.courseCode, year: c.year })), null, 2)}
  `;

  const context = input.role === 'student' ? studentContext : teacherContext;

  const result = await departmentAssistant({...input, context});
  return result;
}

export async function generateTimetableAction(input: GenerateTimetableInput): Promise<GenerateTimetableOutput> {
    const result = await generateTimetable(input);
    return result;
}
