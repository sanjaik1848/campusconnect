// This file contains the Genkit flow for automatically generating a class timetable.

'use server';

/**
 * @fileOverview Generates a weekly class schedule based on teacher and course constraints.
 *
 * - generateTimetable - A function that handles the timetable generation process.
 * - GenerateTimetableInput - The input type for the generateTimetable function.
 * - GenerateTimetableOutput - The return type for the generateTimetable function.
 */

import {ai} from '@/ai/genkit';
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

export async function generateTimetable(input: GenerateTimetableInput): Promise<GenerateTimetableOutput> {
  return generateTimetableFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTimetablePrompt',
  input: {schema: GenerateTimetableInputSchema},
  output: {schema: GenerateTimetableOutputSchema},
  prompt: `You are an AI assistant that creates a weekly class timetable for a college.

  **Constraints:**
  1.  The timetable should be for a 5-day week: Monday, Tuesday, Wednesday, Thursday, Friday.
  2.  There are 5 working periods per day.
  3.  The period timings are:
      - Period 1: 09:00 AM - 10:00 AM
      - Period 2: 10:00 AM - 11:00 AM
      - Period 3: 11:00 AM - 12:00 PM
      - Period 4: 01:00 PM - 02:00 PM
      - Period 5: 02:00 PM - 03:00 PM
  4.  A teacher cannot be assigned to two different classes in the same period.
  5.  A classroom cannot be occupied by two different classes in the same period.
  6.  Distribute the classes for each course evenly throughout the week to match the required 'hoursPerWeek'. For example, if a course needs 3 hours per week, schedule it on three different days.

  **Inputs:**
  - Courses, Teachers, and Hours per week:
  \`\`\`json
  {{{json courses}}}
  \`\`\`
  - Available Classrooms:
  \`\`\`json
  {{{json classrooms}}}
  \`\`\`

  Generate a complete timetable based on these inputs and constraints. Ensure every course is allocated the correct number of hours. Fill every available period slot. If there are more slots than required hours, you can schedule "Free Period" or "Self-Study" for some slots, but prioritize scheduling all required courses first.
  `,
});

const generateTimetableFlow = ai.defineFlow(
  {
    name: 'generateTimetableFlow',
    inputSchema: GenerateTimetableInputSchema,
    outputSchema: GenerateTimetableOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
