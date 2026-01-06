'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized rental property recommendations.
 *
 * The flow takes user search history, profile data, and desired features as input.
 * It returns a list of recommended property IDs.
 *
 * @exports {
 *   getPropertyRecommendations,
 *   GetPropertyRecommendationsInput,
 *   GetPropertyRecommendationsOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPropertyRecommendationsInputSchema = z.object({
  searchHistory: z.array(
    z.object({
      propertyType: z.string().optional(),
      county: z.string().optional(),
      area: z.string().optional(),
      priceRange: z.string().optional(),
      keywords: z.string().optional(),
    })
  ).describe('The user\'s recent search history.'),
  profileData: z.object({
    age: z.number().optional(),
    occupation: z.string().optional(),
    budget: z.number().optional(),
    preferredAmenities: z.array(z.string()).optional(),
  }).describe('The user\'s profile data.'),
  desiredFeatures: z.array(z.string()).describe('The user\'s desired property features.'),
});
export type GetPropertyRecommendationsInput = z.infer<typeof GetPropertyRecommendationsInputSchema>;

const GetPropertyRecommendationsOutputSchema = z.object({
  recommendedPropertyIds: z.array(z.string()).describe('A list of recommended property IDs.'),
});
export type GetPropertyRecommendationsOutput = z.infer<typeof GetPropertyRecommendationsOutputSchema>;

export async function getPropertyRecommendations(input: GetPropertyRecommendationsInput): Promise<GetPropertyRecommendationsOutput> {
  return getPropertyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getPropertyRecommendationsPrompt',
  input: {schema: GetPropertyRecommendationsInputSchema},
  output: {schema: GetPropertyRecommendationsOutputSchema},
  prompt: `You are a rental property recommendation expert. Based on the user's search history, profile data, and desired features, provide a list of recommended property IDs.

Search History:
{{#each searchHistory}}
- Property Type: {{propertyType}}, County: {{county}}, Area: {{area}}, Price Range: {{priceRange}}, Keywords: {{keywords}}
{{/each}}

Profile Data:
- Age: {{profileData.age}}, Occupation: {{profileData.occupation}}, Budget: {{profileData.budget}}, Preferred Amenities: {{profileData.preferredAmenities}}

Desired Features:
{{#each desiredFeatures}}
- {{this}}
{{/each}}

Based on this information, recommend the most suitable property IDs.  The property IDs should be realistic, and comma separated (e.g. 123, 456, 789).  Return only a JSON formatted list of the properties, nothing else.`,
});

const getPropertyRecommendationsFlow = ai.defineFlow(
  {
    name: 'getPropertyRecommendationsFlow',
    inputSchema: GetPropertyRecommendationsInputSchema,
    outputSchema: GetPropertyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
