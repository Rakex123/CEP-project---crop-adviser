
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
  {
    id: 'glyphosate',
    name: 'Glyphosate',
    type: 'pesticide',
    image: 'herbicide-bottle',
    description: 'A widely used broad-spectrum systemic herbicide that kills weeds and grasses that compete with crops.',
    usage: 'Apply directly to the foliage of unwanted plants. Be careful to avoid contact with desired crops unless they are glyphosate-resistant.',
    target: 'Broadleaf weeds and grasses',
    dosage: 'Varies by concentration and target weed. Always follow label directions.',
    safety: 'Controversial environmental impact. Avoid spray drift. Wear gloves and eye protection. Do not use near water bodies.',
    compatibleCrops: ['Genetically Modified Soy, Corn, Cotton (Glyphosate-resistant varieties)', 'General weed control before planting'],
    composition: 'N-(phosphonomethyl)glycine',
  },
  {
    id: 'mancozeb',
    name: 'Mancozeb',
    type: 'pesticide',
    image: 'fungicide-powder',
    description: 'A broad-spectrum contact fungicide used to protect crops from a wide range of fungal diseases.',
    usage: 'Mix with water and spray onto plant surfaces. It forms a protective barrier that prevents fungal spore germination.',
    target: 'Blights, leaf spots, rusts, and downy mildew',
    dosage: 'Typically 2-3 grams per liter of water, but check product label for specific crops.',
    safety: 'Wear protective clothing, gloves, and a mask. Avoid inhalation of dust or spray. Keep livestock away from treated areas.',
    compatibleCrops: ['Potato', 'Tomato', 'Grapes', 'Wheat', 'Apple'],
    composition: 'Manganese ethylenebis(dithiocarbamate) (polymeric) complex with zinc salt',
  },
  {
    id: 'bt',
    name: 'Bacillus Thuringiensis (Bt)',
    type: 'pesticide',
    image: 'bt-pesticide',
    description: 'A microbial pesticide made from a naturally occurring soil bacterium. It produces proteins that are toxic to specific insect larvae.',
    usage: 'Spray on foliage where target pests are feeding. The insect must ingest it for it to be effective.',
    target: 'Caterpillars (larvae of moths and butterflies), mosquito larvae, and some beetle larvae.',
    dosage: 'Follow product-specific instructions. Often sold as a wettable powder or liquid concentrate.',
    safety: 'Very safe for humans, pets, and beneficial insects like bees and ladybugs. Certified for organic farming.',
    compatibleCrops: ['Vegetables (Cabbage, Broccoli, Tomato)', 'Cotton', 'Maize (Corn)', 'Forestry'],
    composition: 'Live spores and crystalline delta-endotoxins from Bacillus thuringiensis.',
  },
];
