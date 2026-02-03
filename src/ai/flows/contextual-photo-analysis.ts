// src/ai/flows/contextual-photo-analysis.ts
'use server';

/**
 * @fileOverview Implements the Contextual Photo Analysis flow. This flow allows operators to take a photo of a piece of equipment and ask a question about it, 
 * so that the application can analyze the image, identify the equipment, and provide relevant information from the database.
 * This flow leverages a Genkit prompt to combine image analysis and question answering.
 *
 * - contextualPhotoAnalysis - The main function that orchestrates the contextual photo analysis process.
 * - ContextualPhotoAnalysisInput - The input type for the contextualPhotoAnalysis function.
 * - ContextualPhotoAnalysisOutput - The return type for the contextualPhotoAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualPhotoAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the equipment, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  question: z.string().describe('The question about the equipment in the photo.'),
  equipmentId: z.string().optional().describe('The equipment ID, if already known.'),
});
export type ContextualPhotoAnalysisInput = z.infer<typeof ContextualPhotoAnalysisInputSchema>;

const ContextualPhotoAnalysisOutputSchema = z.object({
  equipmentId: z.string().describe('The identified equipment ID.'),
  answer: z.string().describe('The answer to the question about the equipment.'),
});
export type ContextualPhotoAnalysisOutput = z.infer<typeof ContextualPhotoAnalysisOutputSchema>;

export async function contextualPhotoAnalysis(input: ContextualPhotoAnalysisInput): Promise<ContextualPhotoAnalysisOutput> {
  return contextualPhotoAnalysisFlow(input);
}

const contextualPhotoAnalysisPrompt = ai.definePrompt({
  name: 'contextualPhotoAnalysisPrompt',
  input: {schema: ContextualPhotoAnalysisInputSchema},
  output: {schema: ContextualPhotoAnalysisOutputSchema},
  prompt: `You are an expert power plant operator.

You will analyze a photo of a piece of equipment and answer a question about it.

First, identify the equipment in the photo. If the equipmentId is already provided, confirm that the photo matches the provided equipment ID.

Then, answer the question about the equipment, using your knowledge and any relevant information you can find.

Here is the photo: {{media url=photoDataUri}}

Here is the question: {{{question}}}

{% if equipmentId %}Here is the equipment ID: {{{equipmentId}}}{% endif %}`,
});

const contextualPhotoAnalysisFlow = ai.defineFlow(
  {
    name: 'contextualPhotoAnalysisFlow',
    inputSchema: ContextualPhotoAnalysisInputSchema,
    outputSchema: ContextualPhotoAnalysisOutputSchema,
  },
  async input => {
    const {output} = await contextualPhotoAnalysisPrompt(input);
    return output!;
  }
);
