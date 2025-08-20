// src/services/fully-optimized-resume.service.ts
import { callGemini } from "./gemini-client";
import { createFullyOptimizedResumeBuilderPrompt } from "@/lib/fully-optimized-prompts";
import { OptimizedResume } from "@/types/analysis";

/**
 * Builds a fully optimized resume by completely rebuilding it from scratch.
 * @param originalResumeText The user's original resume text.
 * @param jobDescriptionText The target job description text.
 * @returns A promise that resolves to the structured, optimized resume object.
 */
export const buildFullyOptimizedResume = async (
  originalResumeText: string,
  jobDescriptionText: string
): Promise<OptimizedResume> => {
  try {
    const prompt = createFullyOptimizedResumeBuilderPrompt(originalResumeText, jobDescriptionText);
    const optimizedResume = await callGemini<OptimizedResume>(prompt);
    return optimizedResume;
  } catch (error) {
    console.error("Error in buildFullyOptimizedResume:", error);
    throw error;
  }
};
