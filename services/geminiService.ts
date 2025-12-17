import { GoogleGenAI, Type } from "@google/genai";
import { Course, Assignment, DailyPlan } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Extend Course locally for AI purposes since we pass enriched courses
interface EnrichedCourse extends Course {
  name: string;
}

export const generateStudyPlan = async (
  courses: EnrichedCourse[],
  assignments: Assignment[],
  startDate: string
): Promise<DailyPlan[]> => {
  if (!apiKey) {
    console.error("API Key is missing");
    throw new Error("API Key is missing");
  }

  const model = "gemini-2.5-flash";
  
  // Prepare data for the prompt
  const inputData = {
    currentDate: startDate,
    weeklySchedule: courses,
    upcomingAssignments: assignments,
  };

  const systemInstruction = `
    You are an expert student productivity planner. 
    Your goal is to create a balanced 5-day study plan (starting from the currentDate) that incorporates the student's fixed weekly class schedule and distributes the workload for upcoming assignments.
    
    Rules:
    1. Include all fixed classes from the 'weeklySchedule' on their respective days.
    2. Allocate study blocks for 'upcomingAssignments' before their due dates.
    3. Break down large assignments into smaller 'study' chunks.
    4. Avoid burnout: Don't schedule more than 10 hours of work/class per day.
    5. Be specific with task titles (e.g., "Work on History Essay").
    6. Output strictly in JSON format matching the schema.
    7. All text output (titles, descriptions) MUST be in HEBREW.
    8. The dayName should be in Hebrew (יום ראשון, יום שני, etc.).
    9. All times must be in 24-hour format (HH:MM). Do not use AM/PM.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Generate a plan based on this data: ${JSON.stringify(inputData)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              date: { type: Type.STRING, description: "YYYY-MM-DD" },
              dayName: { type: Type.STRING, description: "Hebrew name of the day" },
              totalStudyHours: { type: Type.NUMBER },
              tasks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    type: { type: Type.STRING, enum: ["class", "study", "assignment", "break"] },
                    startTime: { type: Type.STRING, description: "HH:MM 24-hour format, optional" },
                    durationMinutes: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    completed: { type: Type.BOOLEAN },
                  },
                  required: ["id", "title", "type", "durationMinutes", "completed"],
                },
              },
            },
            required: ["date", "dayName", "tasks", "totalStudyHours"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DailyPlan[];
    }
    return [];
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};
