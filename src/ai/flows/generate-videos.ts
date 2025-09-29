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
});

const VideoOutputSchema = z.object({
    url: z.string().describe('The data URI of the generated video.'),
    title: z.string(),
    description: z.string(),
});

type VideoOutput = z.infer<typeof VideoOutputSchema>;

const videoRequests = [
    {
        id: 'crop-advisor',
        prompt: 'A cinematic, high-resolution video of a farmer using a tablet in a lush green field, with data overlays showing crop health. Golden hour lighting.',
        title: 'SmartCrop Advisor',
        description: 'AI-powered insights for modern farming. Discover the perfect crops for your land with real-time data and expert analysis.',
    },
    {
        id: 'knowledge-hub',
        prompt: 'A dynamic, high-resolution video showing a split screen of diverse Indian agricultural landscapes: rice paddies, wheat fields, and cotton farms. Smooth transitions.',
        title: 'Intelligent Knowledge Hub',
        description: 'Explore a vast database of crops, varieties, and location-specific farming techniques for India.',
    },
    {
        id: 'ai-recommendations',
        prompt: 'An animated, high-resolution video illustrating data points (temperature, rainfall, soil type) flowing into a central brain icon, which then outputs a glowing plant icon.',
        title: 'AI-Powered Recommendations',
        description: 'Our advanced AI analyzes your environmental conditions to suggest the most profitable and sustainable crops.',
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
        console.error(`Error generating video for prompt "${request.prompt}":`, error);
        // Fallback to a placeholder if video generation fails
        return {
            url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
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
