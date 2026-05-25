'use server';
/**
 * @fileOverview A Genkit flow for generating personalized motivational messages and summaries based on daily goal completion.
 *
 * - generateMomentumInsight - A function that generates a personalized motivational message.
 * - GenerateMomentumInsightInput - The input type for the generateMomentumInsight function.
 * - GenerateMomentumInsightOutput - The return type for the generateMomentumInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMomentumInsightInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  dailyGoals:
    z.array(
      z.object({
        description: z.string().describe('Description of the daily goal.'),
        completed: z.boolean().describe('Whether the goal was completed.'),
      })
    )
    .describe('A list of daily goals with their completion status.'),
  currentStreakDay: z.number().describe('The current day of the 75-day streak.'),
});
export type GenerateMomentumInsightInput = z.infer<typeof GenerateMomentumInsightInputSchema>;

const GenerateMomentumInsightOutputSchema = z.object({
  message: z.string().describe('A personalized motivational message and summary.'),
});
export type GenerateMomentumInsightOutput = z.infer<typeof GenerateMomentumInsightOutputSchema>;

export async function generateMomentumInsight(
  input: GenerateMomentumInsightInput
): Promise<GenerateMomentumInsightOutput> {
  return generateMomentumInsightFlow(input);
}

const momentumInsightPrompt = ai.definePrompt({
  name: 'momentumInsightPrompt',
  input: {schema: GenerateMomentumInsightInputSchema},
  output: {schema: GenerateMomentumInsightOutputSchema},
  prompt: `As a highly encouraging and personalized motivational coach, your task is to provide a brief, uplifting summary of the user's daily achievements and offer gentle encouragement for their journey.

Here is the user's daily progress:
User Name: {{{userName}}}
Current Streak Day: {{{currentStreakDay}}} of 75

Daily Goals:
{{#each dailyGoals}}
- {{{description}}}: {{#if completed}}Completed! 🎉{{else}}Not yet completed.{{/if}}
{{/each}}

Based on this information, compose a message that:
1. Greets the user warmly.
2. Acknowledges their current streak day.
3. Highlights their completed goals with positive language.
4. If there are uncompleted goals, provides gentle encouragement for the future without being critical.
5. Overall, ensures the message is positive, supportive, and motivating.

Your message should be concise and direct.`,
});

const generateMomentumInsightFlow = ai.defineFlow(
  {
    name: 'generateMomentumInsightFlow',
    inputSchema: GenerateMomentumInsightInputSchema,
    outputSchema: GenerateMomentumInsightOutputSchema,
  },
  async input => {
    const {output} = await momentumInsightPrompt(input);
    return output!;
  }
);
