'use server';

/**
 * @fileOverview Recommends affordable furniture sets based on an uploaded image of a room.
 *
 * - recommendFurnitureFromImage - A function that handles the furniture recommendation process.
 * - RecommendFurnitureFromImageInput - The input type for the recommendFurnitureFromImage function.
 * - RecommendFurnitureFromImageOutput - The return type for the recommendFurnitureFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendFurnitureFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RecommendFurnitureFromImageInput = z.infer<typeof RecommendFurnitureFromImageInputSchema>;

const RecommendFurnitureFromImageOutputSchema = z.object({
  furnitureRecommendations: z
    .array(z.string())
    .describe('A list of recommended furniture sets that match the room design.'),
});
export type RecommendFurnitureFromImageOutput = z.infer<typeof RecommendFurnitureFromImageOutputSchema>;

export async function recommendFurnitureFromImage(
  input: RecommendFurnitureFromImageInput
): Promise<RecommendFurnitureFromImageOutput> {
  return recommendFurnitureFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendFurnitureFromImagePrompt',
  input: {schema: RecommendFurnitureFromImageInputSchema},
  output: {schema: RecommendFurnitureFromImageOutputSchema},
  prompt: `You are an interior design assistant that specializes in recommending affordable furniture sets.

  Analyze the provided image of a room and suggest furniture sets that would match the design.
  Make sure the recommendations are affordable and widely available.

  Here is the image of the room:
  {{media url=photoDataUri}}`,
});

const recommendFurnitureFromImageFlow = ai.defineFlow(
  {
    name: 'recommendFurnitureFromImageFlow',
    inputSchema: RecommendFurnitureFromImageInputSchema,
    outputSchema: RecommendFurnitureFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
