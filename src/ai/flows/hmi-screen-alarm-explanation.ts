// ============================================
// FICHIER : src/ai/flows/hmi-screen-alarm-explanation.ts
// ============================================

'use server';

/**
 * @fileOverview This file defines a Genkit flow to handle the HMI screen alarm explanation story.
 *  It detects the alarm from a photo of an HMI screen, retrieves explanations and remediation
 *  procedures, and returns a response with the relevant information, displaying them with high priority
 *  and using accelerated TTS for urgency.
 *
 * @exports hmiScreenAlarmExplanation - The main function to trigger the flow.
 * @exports HmiScreenAlarmExplanationInput - The input type for the hmiScreenAlarmExplanation function.
 * @exports HmiScreenAlarmExplanationOutput - The output type for the hmiScreenAlarmExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const HmiScreenAlarmExplanationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the HMI screen, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'    ),
});
export type HmiScreenAlarmExplanationInput = z.infer<typeof HmiScreenAlarmExplanationInputSchema>;

// Define the output schema
const HmiScreenAlarmExplanationOutputSchema = z.object({
  alarmId: z.string().describe('The ID of the detected alarm.'),
  explanation: z.string().describe('Explanation of the alarm.'),
  remediationProcedure: z.string().describe('The remediation procedure for the alarm.'),
  priority: z.literal('critical').describe('The priority of the response.'),
  speechText: z.string().describe('The text to be spoken to the operator with accelerated TTS.'),
  procedureSteps: z
    .array(z.string())
    .describe('The steps to follow in the remediation procedure.'),
  equipmentId: z.string().describe('The ID of the equipment involved.'),
});
export type HmiScreenAlarmExplanationOutput = z.infer<typeof HmiScreenAlarmExplanationOutputSchema>;

// Define the tool to detect the alarm from the image
const detectAlarm = ai.defineTool({
  name: 'detectAlarm',
  description: 'Detects the alarm code from a photo of an HMI screen.',
  inputSchema: z.object({
    photoDataUri: z
      .string()
      .describe(
        'A photo of the HMI screen, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      ),
  }),
  outputSchema: z.string().describe('The detected alarm code.'),
},  async (input) => {
  // TODO: Implement template matching with OpenCV.js or similar library here
  // This is a placeholder that returns a dummy alarm code.
  // In a real implementation, this would analyze the image and
  // return the actual alarm code detected from the HMI screen.
  // NOTE: OpenCV.js is not available in server actions, so this functionality
  // must be implemented in the client and passed to the server.
  console.warn("Implement template matching with OpenCV.js in the client.");
  return 'ALM-TG1-OIL-PRESS-LOW';
});

// Define the prompt to retrieve the alarm explanation and remediation procedure
const alarmExplanationPrompt = ai.definePrompt({
  name: 'alarmExplanationPrompt',
  tools: [detectAlarm],
  input: {
    schema: z.object({
      photoDataUri: z.string().describe("The photo of the HMI screen."),
    }),
  },
  output: {schema: HmiScreenAlarmExplanationOutputSchema},
  prompt: `You are an expert power plant operator.

  The operator has taken a photo of an alarm on the HMI screen. You must detect the alarm code from the image, and then provide an explanation of the alarm and the appropriate remediation procedure.

  Photo: {{media url=photoDataUri}}

  Use the detectAlarm tool to detect the alarm code from the image.

  Then, use your knowledge to provide a concise explanation of the alarm and a step-by-step remediation procedure.
  Make sure to include the alarm ID in the response.

  Output in the following JSON format:
  {
    "alarmId": "ALM-TG1-OIL-PRESS-LOW",
    "explanation": "Low oil pressure in Turbine 1",
    "remediationProcedure": "1. Check oil levels. 2. Restart pump.",
    "priority": "critical",
    "speechText": "Low oil pressure in Turbine 1. Check oil levels and restart pump immediately.",
    "procedureSteps": ["Check oil levels", "Restart pump"],
    "equipmentId": "TG1"
  }`,
});

// Define the flow
const hmiScreenAlarmExplanationFlow = ai.defineFlow(
  {
    name: 'hmiScreenAlarmExplanationFlow',
    inputSchema: HmiScreenAlarmExplanationInputSchema,
    outputSchema: HmiScreenAlarmExplanationOutputSchema,
  },
  async input => {
    const {output} = await alarmExplanationPrompt(input);
    return output!;
  }
);

/**
 * Main function to trigger the HMI screen alarm explanation flow.
 * @param input - The input data for the flow.
 * @returns A promise that resolves to the output of the flow.
 */
export async function hmiScreenAlarmExplanation(input: HmiScreenAlarmExplanationInput): Promise<HmiScreenAlarmExplanationOutput> {
  return hmiScreenAlarmExplanationFlow(input);
}
