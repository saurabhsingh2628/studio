'use server';
/**
 * @fileOverview Provides an AI-powered feedback mechanism for quiz performance.
 *
 * - getQuizFeedback - Analyzes a user's quiz score and provides personalized feedback.
 * - QuizFeedbackInput - The input type for the getQuizFeedback function.
 * - QuizFeedbackOutput - The return type for the getQuizFeedback function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizFeedbackInputSchema = z.object({
  score: z.number().describe('The number of correct answers the user got.'),
  totalQuestions: z.number().describe('The total number of questions in the quiz.'),
});
export type QuizFeedbackInput = z.infer<typeof QuizFeedbackInputSchema>;

const QuizFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Personalized feedback based on the user\'s quiz performance. Provide encouragement and suggest areas for improvement.'),
});
export type QuizFeedbackOutput = z.infer<typeof QuizFeedbackOutputSchema>;

export async function getQuizFeedback(input: QuizFeedbackInput): Promise<QuizFeedbackOutput> {
  return quizFeedbackFlow(input);
}

const quizFeedbackPrompt = ai.definePrompt({
  name: 'quizFeedbackPrompt',
  input: { schema: QuizFeedbackInputSchema },
  output: { schema: QuizFeedbackOutputSchema },
  prompt: `You are an AI-powered educational assistant for a computer networking learning app.

A student has just completed a quiz. Their score was {{{score}}} out of {{{totalQuestions}}}.

Analyze their performance and provide a short, encouraging, and helpful feedback message.

- If the score is high, praise them and briefly mention the importance of the concepts.
- If the score is average, encourage them and suggest reviewing the incorrect answers and using the simulation modules.
- If the score is low, be very encouraging, tell them it's okay, and strongly recommend they review the material in the OSI Model and TCP/IP Suite modules to build a stronger foundation.

Keep the feedback to 2-3 sentences.`,
});

const quizFeedbackFlow = ai.defineFlow(
  {
    name: 'quizFeedbackFlow',
    inputSchema: QuizFeedbackInputSchema,
    outputSchema: QuizFeedbackOutputSchema,
  },
  async (input) => {
    const { output } = await quizFeedbackPrompt(input);
    return output!;
  }
);
