
'use server';

import { validateAttendance, ValidateAttendanceInput } from '@/ai/flows/validate-attendance';
import { departmentAssistant, DepartmentAssistantInput, DepartmentAssistantOutput } from '@/ai/flows/department-assistant-flow';
import { generateTimetable } from '@/ai/flows/generate-timetable-flow';
import { analyzeAttendance, AnalyzeAttendanceInput, AnalyzeAttendanceOutput } from '@/ai/flows/analyze-attendance-flow';
import type { GenerateTimetableInput, GenerateTimetableOutput } from '@/ai/schemas';
import { headers } from 'next/headers';
import { courses, teachers, departments, notifications, classrooms, assignments, studentDetails, campusZones, mockStudentAttendanceLogs, updateStudentReferencePhoto, approveReferencePhoto as approvePhoto, rejectReferencePhoto as rejectPhoto, students } from '@/lib/data';

type CheckAttendanceInput = {
  photoDataUri: string;
  locationData: string;
  // In a real app, you'd fetch this from your database for the student's current class
  classroomId: string;
  studentIpAddress: string;
};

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
  try {
    const classroom = classrooms.find(c => c.id === input.classroomId);
    if (!classroom) {
        throw new Error('Classroom configuration not found for attendance check.');
    }
    
    // For face matching, we need the student's reference photo.
    // In a real app, you'd fetch this from a user profile database. Here, we mock it.
    const referencePhotoDataUri = studentDetails.referencePhoto;
    if (!referencePhotoDataUri) {
         throw new Error('Student reference photo not found for face matching.');
    }


    const validationInput: ValidateAttendanceInput = {
      photoDataUri: input.photoDataUri,
      referencePhotoDataUri,
      locationData: input.locationData,
      studentIpAddress: input.studentIpAddress,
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

export async function analyzeAttendanceAction(studentId: string): Promise<AnalyzeAttendanceOutput> {
    // In a real app, you would fetch all this data from your database based on the studentId.
    // For this demo, we'll use mocked data.
    const student = students.find(s => s.id === studentId);
    if (!student) {
        throw new Error("Student not found");
    }
    const input: AnalyzeAttendanceInput = {
        studentName: student.name,
        studentId: student.id,
        course: studentDetails.class, // This should be dynamic per student
        semester: studentDetails.semester,
        attendanceLogs: mockStudentAttendanceLogs,
        totalSessions: 100, // Mocked total sessions for the semester so far
        thresholdPercentage: 75,
        classAveragePercentage: 88, // Mocked class average
    };

    const result = await analyzeAttendance(input);
    return result;
}


export async function getPublicIpAddress(): Promise<{ ip: string | null }> {
    try {
        const response = await fetch('https://api.ipify.org?format=json', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            return { ip: null };
        }
        const data = await response.json();
        return { ip: data.ip || null };
    } catch (error) {
        console.error('Failed to fetch public IP:', error);
        return { ip: null };
    }
}

export async function saveStudentReferencePhotoAction(dataUri: string): Promise<{ success: boolean }> {
    try {
        // In a real app, this would save to a database.
        // Here, we just update the mock data in memory.
        updateStudentReferencePhoto(dataUri);
        return { success: true };
    } catch (error) {
        console.error("Failed to save reference photo:", error);
        return { success: false };
    }
}

export async function approveReferencePhotoAction(studentId: string): Promise<{ success: boolean }> {
    // This is mocked. In a real app, you'd look up the student by ID.
    if (studentId === studentDetails.id) {
        approvePhoto();
        return { success: true };
    }
    return { success: false };
}

export async function rejectReferencePhotoAction(studentId: string): Promise<{ success: boolean }> {
    // This is mocked.
    if (studentId === studentDetails.id) {
        rejectPhoto();
        return { success: true };
    }
    return { success: false };
}
