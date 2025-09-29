'use server';
/**
 * @fileOverview A flow to generate videos for the homepage carousel.
 *
 * - generateHomePageVideos - A function that handles video generation.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';
import * as fs from 'fs';
import { Readable } from 'stream';

const VideoRequestSchema = z.object({
    prompt: z.string().describe('The text prompt for video generation.'),
    id: z.string().describe('A unique identifier for the video.'),
    title: z.string().describe('The title for the video slide.'),
    description: z.string().describe('The description for the video slide.'),
    fallbackUrl: z.string().url().describe('A high-quality fallback video URL.'),
});

const VideoOutputSchema = z.object({
    url: z.string().describe('The data URI of the generated video.'),
    title: z.string(),
    description: z.string(),
});

type VideoOutput = z.infer<typeof VideoOutputSchema>;

const videoRequests = [
    {
        id: 'wheat-harvest',
        prompt: 'A breathtaking aerial drone shot of vast, golden wheat fields in Punjab, India, during harvest time, with combines moving methodically through the crops under a clear blue sky.',
        title: 'The Heart of the Harvest',
        description: 'From the breadbasket of India to your table. Our insights help optimize every stage of cultivation.',
        fallbackUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    },
    {
        id: 'spice-plantation',
        prompt: 'A cinematic tracking shot through a lush spice plantation in Kerala, India. The camera moves past cardamom plants, black pepper vines, and cinnamon trees, with sunlight filtering through the canopy.',
        title: 'A Legacy of Spices',
        description: 'Unlock the potential of your land with our AI, tailored for the unique climates of India\'s spice coast.',
        fallbackUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    },
    {
        id: 'tea-picking',
        prompt: 'Vibrant close-up shots of women in colorful saris skillfully picking tea leaves in the rolling hills of Darjeeling, with misty mountains in the background.',
        title: 'Sustainable Farming, Future Growth',
        description: 'Our AI promotes eco-friendly practices for a healthier planet and more profitable harvests.',
        fallbackUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    },
];

export const generateHomePageVideos = ai.defineFlow(
  {
    name: 'generateHomePageVideos',
    inputSchema: z.void(),
    outputSchema: z.array(VideoOutputSchema),
  },
  async () => {
    // Due to billing constraints with the video generation API, we will directly return the high-quality fallback videos.
    // This ensures the application remains stable and the homepage is always populated with relevant content.
    console.log("Video generation is skipped due to billing constraints. Returning fallback videos directly.");
    
    const fallbackVideos: VideoOutput[] = videoRequests.map(request => ({
        url: request.fallbackUrl,
        title: request.title,
        description: request.description,
    }));
    
    return fallbackVideos;
  }
);
