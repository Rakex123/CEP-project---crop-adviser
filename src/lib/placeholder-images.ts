import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = (data as any).placeholderImages;

export function findImage(id: string): ImagePlaceholder | undefined {
    return PlaceHolderImages.find(p => p.id === id);
}

export function findImages(ids: string[]): ImagePlaceholder[] {
    return ids.map(id => findImage(id)).filter(p => p !== undefined) as ImagePlaceholder[];
}
