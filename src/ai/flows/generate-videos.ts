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


async function generateSingleVideo(request: z.infer<typeof VideoRequestSchema>): Promise<VideoOutput> {
    try {
        let { operation } = await ai.generate({
            model: googleAI.model('veo-2.0-generate-001'),
            prompt: request.prompt,
            config: {
                durationSeconds: 5,
                aspectRatio: '16:9',
            },
        });

        if (!operation) {
            throw new Error('Expected the model to return an operation');
        }

        // Wait for the operation to complete
        while (!operation.done) {
            await new Promise((resolve) => setTimeout(resolve, 5000)); // wait 5 seconds
            operation = await ai.checkOperation(operation);
        }

        if (operation.error) {
            // Re-throw the error to be caught by the catch block
            throw new Error('Failed to generate video: ' + operation.error.message);
        }

        const video = operation.output?.message?.content.find((p) => !!p.media);
        if (!video || !video.media?.url) {
            throw new Error('Failed to find the generated video in operation result');
        }

        // The URL from Veo is temporary and needs the API key.
        const fetch = (await import('node-fetch')).default;
        const videoDownloadResponse = await fetch(
            `${video.media.url}&key=${process.env.GEMINI_API_KEY}`
        );

        if (!videoDownloadResponse.ok || !videoDownloadResponse.body) {
            throw new Error(`Failed to download video: ${videoDownloadResponse.statusText}`);
        }
        
        const videoBuffer = await videoDownloadResponse.arrayBuffer();
        const base64Video = Buffer.from(videoBuffer).toString('base64');
        const contentType = video.media.contentType || 'video/mp4';

        return {
            url: `data:${contentType};base64,${base64Video}`,
            title: request.title,
            description: request.description,
        };

    } catch (error) {
        console.error(`Error generating video for prompt "${request.prompt}". Using fallback. Error:`, error);
        // Fallback to a high-quality stock video if generation fails for any reason
        return {
            url: request.fallbackUrl,
            title: request.title,
            description: request.description,
        };
    }
}


export const generateHomePageVideos = ai.defineFlow(
  {
    name: 'generateHomePageVideos',
    inputSchema: z.void(),
    outputSchema: z.array(VideoOutputSchema),
  },
  async () => {
    // This will run all video generation requests in parallel
    const videoPromises = videoRequests.map(generateSingleVideo);
    const results = await Promise.all(videoPromises);
    return results;
  }
);
