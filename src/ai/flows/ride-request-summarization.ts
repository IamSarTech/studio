'use server';
/**
 * @fileOverview Summarizes ride requests for drivers, providing key details like pickup and drop-off locations and time.
 *
 * - summarizeRideRequest - A function that summarizes ride request details.
 * - SummarizeRideRequestInput - The input type for the summarizeRideRequest function.
 * - SummarizeRideRequestOutput - The return type for the summarizeRideRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRideRequestInputSchema = z.object({
  pickupLocation: z.string().describe('The pickup location of the ride request.'),
  dropoffLocation: z.string().describe('The drop-off location of the ride request.'),
  travelDateTime: z.string().describe('The date and time of travel for the ride request (e.g., 2024-08-15T09:00:00).'),
});
export type SummarizeRideRequestInput = z.infer<typeof SummarizeRideRequestInputSchema>;

const SummarizeRideRequestOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the ride request including pickup, drop-off, and time.'),
});
export type SummarizeRideRequestOutput = z.infer<typeof SummarizeRideRequestOutputSchema>;

export async function summarizeRideRequest(input: SummarizeRideRequestInput): Promise<SummarizeRideRequestOutput> {
  return summarizeRideRequestFlow(input);
}

const summarizeRideRequestPrompt = ai.definePrompt({
  name: 'summarizeRideRequestPrompt',
  input: {schema: SummarizeRideRequestInputSchema},
  output: {schema: SummarizeRideRequestOutputSchema},
  prompt: `You are a ride request summarization expert.

  Please summarize the following ride request details in a concise manner, highlighting the key information for a driver to quickly assess the request. Include pickup location, drop-off location, and time.  The current date is {{travelDateTime}}.

  Pickup Location: {{{pickupLocation}}}
  Drop-off Location: {{{dropoffLocation}}}
  Time: {{{travelDateTime}}}`, //Include the date time into prompt, the tool decides what information from the database is relevant and what information is not.
});

const summarizeRideRequestFlow = ai.defineFlow(
  {
    name: 'summarizeRideRequestFlow',
    inputSchema: SummarizeRideRequestInputSchema,
    outputSchema: SummarizeRideRequestOutputSchema,
  },
  async input => {
    const {output} = await summarizeRideRequestPrompt(input);
    return output!;
  }
);
