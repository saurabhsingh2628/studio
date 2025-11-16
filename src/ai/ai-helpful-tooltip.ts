// src/ai/ai-helpful-tooltip.ts
'use server';
/**
 * @fileOverview Provides an AI-powered tooltip to analyze user performance and offer helpful information.
 *
 * - analyzeUserPerformance - Analyzes user performance in network simulations and quizzes.
 * - AnalyzeUserPerformanceInput - The input type for the analyzeUserPerformance function.
 * - AnalyzeUserPerformanceOutput - The return type for the analyzeUserPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserPerformanceInputSchema = z.object({
  activityType: z.enum(['simulation', 'quiz']).describe('The type of activity the user is engaged in.'),
  topic: z.string().describe('The specific networking topic covered in the activity.'),
  userAnswer: z.string().optional().describe('The user\u0027s answer to the quiz question, if applicable.'),
  simulationData: z.string().optional().describe('Data from the simulation, if applicable.'),
  performanceMetrics: z.string().describe('Metrics reflecting the user\u0027s performance, such as score or time taken.'),
});
export type AnalyzeUserPerformanceInput = z.infer<typeof AnalyzeUserPerformanceInputSchema>;

const AnalyzeUserPerformanceOutputSchema = z.object({
  helpfulInformation: z.string().describe('Helpful information to guide the user, tailored to their performance and the topic.'),
});
export type AnalyzeUserPerformanceOutput = z.infer<typeof AnalyzeUserPerformanceOutputSchema>;

export async function analyzeUserPerformance(input: AnalyzeUserPerformanceInput): Promise<AnalyzeUserPerformanceOutput> {
  return analyzeUserPerformanceFlow(input);
}

const analyzeUserPerformancePrompt = ai.definePrompt({
  name: 'analyzeUserPerformancePrompt',
  input: {schema: AnalyzeUserPerformanceInputSchema},
  output: {schema: AnalyzeUserPerformanceOutputSchema},
  prompt: `You are an AI-powered educational assistant that provides helpful information to students learning about computer networking.

You will receive data about a student's performance in a simulation or quiz, the topic they are studying, and their specific answers or actions.

Based on this information, you will provide a helpful tooltip with targeted guidance to help them better understand the concepts they are struggling with.

Activity Type: {{{activityType}}}
Topic: {{{topic}}}
User Answer: {{{userAnswer}}}
Simulation Data: {{{simulationData}}}
Performance Metrics: {{{performanceMetrics}}}

Helpful Information:`, 
});

const analyzeUserPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeUserPerformanceFlow',
    inputSchema: AnalyzeUserPerformanceInputSchema,
    outputSchema: AnalyzeUserPerformanceOutputSchema,
  },
  async input => {
    const {output} = await analyzeUserPerformancePrompt(input);
    return output!;
  }
);
