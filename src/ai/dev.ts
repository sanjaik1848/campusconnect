import { config } from 'dotenv';
config();

import '@/ai/flows/validate-attendance.ts';
import '@/ai/flows/department-assistant-flow.ts';
import '@/ai/flows/generate-timetable-flow.ts';
import '@/ai/flows/analyze-attendance-flow.ts';
import '@/ai/schemas.ts';
