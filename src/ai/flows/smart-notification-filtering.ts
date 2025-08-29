'use server';

/**
 * @fileOverview Implements a smart notification filtering system for ride requests and updates.
 *
 * - filterNotifications - Filters ride request notifications based on user preferences.
 * - FilterNotificationsInput - The input type for the filterNotifications function, defining user preferences and ride request details.
 * - FilterNotificationsOutput - The return type for the filterNotifications function, indicating whether to send the notification.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterNotificationsInputSchema = z.object({
  userPreferences: z
    .object({
      preferredRoutes: z
        .array(z.string())
        .describe('Preferred routes for the user.'),
      preferredTimeOfDay: z
        .string()
        .describe('Preferred time of day for the user (e.g., morning, evening).'),
    })
    .describe('User preferences for ride requests.'),
  rideRequestDetails: z
    .object({
      pickupLocation: z.string().describe('Pickup location of the ride request.'),
      dropoffLocation: z.string().describe('Drop-off location of the ride request.'),
      requestTime: z.string().describe('Time of the ride request.'),
    })
    .describe('Details of the ride request.'),
});
export type FilterNotificationsInput = z.infer<typeof FilterNotificationsInputSchema>;

const FilterNotificationsOutputSchema = z.object({
  shouldSendNotification: z
    .boolean()
    .describe('Whether the notification should be sent to the user.'),
  reason: z.string().optional().describe('Reason for filtering the notification, if applicable.'),
});
export type FilterNotificationsOutput = z.infer<typeof FilterNotificationsOutputSchema>;

export async function filterNotifications(
  input: FilterNotificationsInput
): Promise<FilterNotificationsOutput> {
  return filterNotificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterNotificationsPrompt',
  input: {schema: FilterNotificationsInputSchema},
  output: {schema: FilterNotificationsOutputSchema},
  prompt: `You are a smart notification filter that determines whether a user should receive a notification for a ride request based on their preferences.

User Preferences:
Preferred Routes: {{userPreferences.preferredRoutes}}
Preferred Time of Day: {{userPreferences.preferredTimeOfDay}}

Ride Request Details:
Pickup Location: {{rideRequestDetails.pickupLocation}}
Drop-off Location: {{rideRequestDetails.dropoffLocation}}
Request Time: {{rideRequestDetails.requestTime}}

Based on the user's preferences and the ride request details, determine whether the notification should be sent.

Consider the route, time of day, and any other relevant factors.

If the ride request matches the user's preferences, set shouldSendNotification to true. Otherwise, set it to false and provide a reason.

{{#if (eq userPreferences.preferredTimeOfDay rideRequestDetails.requestTime)}}
  The request time matches the user's preferred time of day.
{{/if}}

Output in JSON format:
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const filterNotificationsFlow = ai.defineFlow(
  {
    name: 'filterNotificationsFlow',
    inputSchema: FilterNotificationsInputSchema,
    outputSchema: FilterNotificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
