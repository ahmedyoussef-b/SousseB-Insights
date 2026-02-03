'use server';

/**
 * @fileOverview Responds to emergency trips by transcribing voice input, extracting the alarm code,
 * and providing remediation procedures.
 *
 * - emergencyTripVoiceResponse - A function that handles the emergency trip voice response process.
 * - EmergencyTripVoiceResponseInput - The input type for the emergencyTripVoiceResponse function.
 * - EmergencyTripVoiceResponseOutput - The return type for the emergencyTripVoiceResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyTripVoiceResponseInputSchema = z.string().describe(
  'The voice transcript of the alarm that triggered the trip.'
);
export type EmergencyTripVoiceResponseInput = z.infer<
  typeof EmergencyTripVoiceResponseInputSchema
>;

const EmergencyTripVoiceResponseOutputSchema = z.object({
  text: z.string().describe('The response text to display to the operator.'),
  speechText: z.string().describe('The text to be spoken to the operator.'),
  priority: z.literal('critical').describe('The priority of the response.'),
  procedureSteps: z
    .array(z.string())
    .describe('The steps to follow in the remediation procedure.'),
  equipmentId: z.string().describe('The ID of the equipment involved.'),
  alarmId: z.string().describe('The ID of the alarm that triggered the trip.'),
});
export type EmergencyTripVoiceResponseOutput = z.infer<
  typeof EmergencyTripVoiceResponseOutputSchema
>;

export async function emergencyTripVoiceResponse(
  input: EmergencyTripVoiceResponseInput
): Promise<EmergencyTripVoiceResponseOutput> {
  return emergencyTripVoiceResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emergencyTripVoiceResponsePrompt',
  input: {schema: EmergencyTripVoiceResponseInputSchema},
  output: {schema: EmergencyTripVoiceResponseOutputSchema},
  prompt: `You are an expert power plant operator. A trip has occurred and the operator has read aloud the alarm that triggered the trip. Your job is to:
1.  Extract the alarm code and the equipment involved from the following transcript: {{{$input}}}
2.  Identify the appropriate remediation procedure.
3.  Provide a concise response to the operator, including the steps to follow.

Ensure that the response includes:
*   A clear statement of the alarm and equipment involved.
*   A list of procedure steps to follow, extracted from the database.
*   The IDs of the equipment and alarm involved.

Output in the following format:
{
  "text": "Response text to display to the operator",
  "speechText": "Text to be spoken to the operator",
  "priority": "critical",
  "procedureSteps": ["Step 1", "Step 2", "Step 3"],
  "equipmentId": "Equipment ID",
  "alarmId": "Alarm ID"
}
`,
});

const emergencyTripVoiceResponseFlow = ai.defineFlow(
  {
    name: 'emergencyTripVoiceResponseFlow',
    inputSchema: EmergencyTripVoiceResponseInputSchema,
    outputSchema: EmergencyTripVoiceResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
