
export type Pesticide = {
  id: string;
  name: string;
  type: 'pesticide';
  image: string;
  description: string;
  usage: string;
  target: string;
  dosage: string;
  safety: string;
  compatibleCrops: string[];
  composition: string;
};

export const pesticides: Pesticide[] = [
  {
    id: 'neem-oil',
    name: 'Neem Oil',
    type: 'pesticide',
    image: 'neem-oil-bottle',
    description: 'A natural, broad-spectrum pesticide and fungicide derived from the neem tree. Effective against many pests.',
    usage: 'Mix with water and a mild soap, then spray on leaves. Apply in the morning or evening.',
    target: 'Aphids, mites, whiteflies, beetles',
    dosage: '5-10ml per liter of water',
    safety: 'Generally safe for humans and pets, but avoid direct contact and ingestion. Do not apply in direct sunlight.',
    compatibleCrops: ['Rice', 'Wheat', 'Maize (Corn)', 'Cotton', 'Soybean', 'Vegetables', 'Fruits'],
    composition: 'Azadirachtin, Nimbin, Nimbidin',
  },
  {
    id: 'imidacloprid',
    name: 'Imidacloprid',
    type: 'pesticide',
    image: 'pesticide-bottle',
    description: 'A systemic insecticide that acts on the central nervous system of insects. Highly effective but use with caution.',
    usage: 'Can be applied as a soil drench, seed treatment, or foliar spray.',
    target: 'Sucking insects like aphids, thrips, and whiteflies',
    dosage: 'Follow manufacturer instructions precisely. Varies by crop and application method.',
    safety: 'Toxic to bees. Wear protective gear during application. Keep away from water sources.',
    compatibleCrops: ['Cotton', 'Sugarcane', 'Rice', 'Potatoes'],
    composition: '1-(6-chloro-3-pyridylmethyl)-N-nitroimidazolidin-2-ylideneamine',
  },
];
