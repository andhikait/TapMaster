'use server';

/**
 * @fileOverview Dynamically adjusts game difficulty based on player performance.
 *
 * Exports:
 * - `adjustDifficulty`: Adjusts the game difficulty based on the player's current score.
 * - `AdjustDifficultyInput`: The input type for the adjustDifficulty function.
 * - `AdjustDifficultyOutput`: The return type for the adjustDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustDifficultyInputSchema = z.object({
  currentScore: z
    .number()
    .describe('The player’s current score in the game.'),
  gameLevel: z
    .number()
    .describe('The current difficulty level of the game. Should be an integer. Higher value means higher difficulty, which means higher speed.'),
});

export type AdjustDifficultyInput = z.infer<typeof AdjustDifficultyInputSchema>;

const AdjustDifficultyOutputSchema = z.object({
  newGameLevel: z
    .number()
    .describe(
      'The new difficulty level for the game, which represents the speed of the objects. Should be an integer.'
    ),
  reason: z
    .string()
    .describe(
      'Explanation of why the game level was adjusted. Should be one short sentence.'
    ),
});

export type AdjustDifficultyOutput = z.infer<typeof AdjustDifficultyOutputSchema>;

export async function adjustDifficulty(
  input: AdjustDifficultyInput
): Promise<AdjustDifficultyOutput> {
  return adjustDifficultyFlow(input);
}

const adjustDifficultyPrompt = ai.definePrompt({
  name: 'adjustDifficultyPrompt',
  input: {schema: AdjustDifficultyInputSchema},
  output: {schema: AdjustDifficultyOutputSchema},
  prompt: `You are a game designer adjusting the difficulty of a game in real-time.

  The player's current score is {{currentScore}} and the game is currently at level {{gameLevel}}.

  Based on the player's score, decide whether to increase, decrease, or maintain the game's difficulty level.

  The newGameLevel should be an integer. Give a short reason for the adjustment.
  If the score is very low, decrease the gameLevel by 1.
  If the score is low, maintain the gameLevel.
  If the score is high, increase the gameLevel by 1.
  If the score is very high, increase the gameLevel by 2.

  The game level should not go below 1.

  Here's the adjustment:
  {  
    "newGameLevel": "...",
    "reason": "..."
  }`,
});

const adjustDifficultyFlow = ai.defineFlow(
  {
    name: 'adjustDifficultyFlow',
    inputSchema: AdjustDifficultyInputSchema,
    outputSchema: AdjustDifficultyOutputSchema,
  },
  async input => {
    const {output} = await adjustDifficultyPrompt(input);
    return output!;
  }
);
