
import {z} from 'genkit';

const TimetableCourseInputSchema = z.object({
  courseName: z.string(),
  courseCode: z.string(),
  teacherName: z.string(),
  hoursPerWeek: z.number(),
});

export const GenerateTimetableInputSchema = z.object({
  courses: z.array(TimetableCourseInputSchema),
  classrooms: z.array(z.string().describe("Available classroom names, e.g., 'Room 301'")),
});
export type GenerateTimetableInput = z.infer<typeof GenerateTimetableInputSchema>;

const TimetableEntrySchema = z.object({
    period: z.number(),
    startTime: z.string(),
    endTime: z.string(),
    courseName: z.string(),
    courseCode: z.string(),
    teacherName: z.string(),
    classroom: z.string(),
});

const DailyScheduleSchema = z.object({
    day: z.string(),
    schedule: z.array(TimetableEntrySchema),
});

export const GenerateTimetableOutputSchema = z.object({
  timetable: z.array(DailyScheduleSchema),
});
export type GenerateTimetableOutput = z.infer<typeof GenerateTimetableOutputSchema>;
