'use server';
/**
 * @fileOverview Provides an AI-powered academic analytics assistant for student attendance.
 *
 * - analyzeAttendance - A function that generates a detailed attendance report for a student.
 * - AnalyzeAttendanceInput - The input type for the analysis.
 * - AnalyzeAttendanceOutput - The output type for the analysis.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AttendanceLogSchema = z.object({
  date: z.string().describe('The date of the class session.'),
  subject: z.string().describe('The subject of the class.'),
  status: z.enum(['present', 'absent', 'late']).describe('The attendance status for that session.'),
});

const AnalyzeAttendanceInputSchema = z.object({
  studentName: z.string(),
  studentId: z.string(),
  course: z.string(),
  semester: z.string(),
  attendanceLogs: z.array(AttendanceLogSchema),
  totalSessions: z.number().describe('The total number of class sessions conducted so far in the semester.'),
  thresholdPercentage: z.number().describe('The minimum required attendance percentage (e.g., 75).'),
  classAveragePercentage: z.number().describe('The average attendance percentage for the entire class.'),
});
export type AnalyzeAttendanceInput = z.infer<typeof AnalyzeAttendanceInputSchema>;

const SubjectWiseStatSchema = z.object({
    subject: z.string(),
    percentage: z.number(),
});

const AnalyzeAttendanceOutputSchema = z.object({
  title: z.string().describe('The title of the report, e.g., "Student Attendance Report — [Student Name]".'),
  overallStats: z.object({
    currentPercentage: z.number(),
    totalPresent: z.number(),
    totalAbsent: z.number(),
    totalLate: z.number(),
  }),
  subjectWiseStats: z.array(SubjectWiseStatSchema).describe('An array of attendance percentages for each subject.'),
  trendsAndComparisons: z.object({
    trend: z.enum(['improving', 'declining', 'stable']),
    trendDescription: z.string().describe('A brief explanation of the attendance trend.'),
    comparisonWithAverage: z.string().describe('A sentence comparing the student\'s attendance with the class average.'),
  }),
  riskAnalysis: z.object({
    level: z.enum(['Low', 'Medium', 'High']),
    prediction: z.string().describe('A prediction of whether the student is at risk of falling below the threshold.'),
  }),
  recommendations: z.array(z.string()).describe('A list of personalized, actionable tips to improve attendance.'),
});
export type AnalyzeAttendanceOutput = z.infer<typeof AnalyzeAttendanceOutputSchema>;


export async function analyzeAttendance(input: AnalyzeAttendanceInput): Promise<AnalyzeAttendanceOutput> {
  return analyzeAttendanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAttendancePrompt',
  input: { schema: AnalyzeAttendanceInputSchema },
  output: { schema: AnalyzeAttendanceOutputSchema },
  prompt: `You are an academic analytics assistant inside the CampusConnect application. Your task is to analyze attendance data for a student and provide clear, structured insights.

  **Input Data:**
  - Student Name: {{studentName}}
  - Student ID: {{studentId}}
  - Course: {{course}}
  - Semester: {{semester}}
  - Total Sessions Conducted: {{totalSessions}}
  - Required Attendance Threshold: {{thresholdPercentage}}%
  - Class Average Attendance: {{classAveragePercentage}}%
  - Attendance Logs:
  \`\`\`json
  {{{json attendanceLogs}}}
  \`\`\`

  **Your Task:**
  Analyze the provided data and generate a comprehensive attendance report. Follow the output format precisely.

  1.  **Calculate Overall Stats**:
      - Calculate the current overall attendance percentage.
      - Count the total number of 'present', 'absent', and 'late' statuses.

  2.  **Calculate Subject-Wise Stats**:
      - For each unique subject, calculate the student's attendance percentage.

  3.  **Analyze Trends & Comparisons**:
      - Analyze the attendance logs chronologically to determine if the trend is 'improving' (more 'present' in the recent half), 'declining' (more 'absent' in the recent half), or 'stable'. Provide a brief description.
      - Compare the student's overall attendance percentage to the class average.

  4.  **Perform Risk Analysis**:
      - Based on the current percentage, the trend, and how close they are to the threshold, classify the risk as 'Low', 'Medium', or 'High'.
      - Provide a predictive statement about whether the student is on track to meet the requirement.

  5.  **Generate Recommendations**:
      - Based on the analysis, provide a few actionable, personalized tips for the student. If attendance is good, the advice should be encouraging. If it's poor, it should be supportive but direct.

  Your response must be professional, student-friendly, and avoid jargon.
  `,
});

const analyzeAttendanceFlow = ai.defineFlow(
  {
    name: 'analyzeAttendanceFlow',
    inputSchema: AnalyzeAttendanceInputSchema,
    outputSchema: AnalyzeAttendanceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
