export type Crop = {
  id: string;
  name: string;
  image: string;
  soil: string;
  rainfall: { min: number; max: number };
  temperature: { min: number; max: number };
  humidity: { min: number; max: number };
  duration: string;
  description: string;
};

export const crops: Crop[] = [
  {
    id: 'rice',
    name: 'Rice',
    image: 'rice-paddy',
    soil: 'Clayey, Loamy',
    rainfall: { min: 1500, max: 3000 },
    temperature: { min: 20, max: 37 },
    humidity: { min: 70, max: 85 },
    duration: '90-150 days',
    description: 'A staple food for over half the world\'s population, rice thrives in warm, humid climates with plenty of water. It prefers heavy clay or loamy soils that can hold water.',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    image: 'wheat-field',
    soil: 'Loamy, Sandy Loam',
    rainfall: { min: 300, max: 900 },
    temperature: { min: 10, max: 25 },
    humidity: { min: 40, max: 70 },
    duration: '110-130 days',
    description: 'A key cereal grain, wheat is grown in temperate climates. It prefers well-drained loamy soils and moderate rainfall. It is less tolerant of high humidity.',
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    image: 'maize-plantation',
    soil: 'Sandy Loam, Loamy',
    rainfall: { min: 600, max: 1100 },
    temperature: { min: 21, max: 32 },
    humidity: { min: 60, max: 80 },
    duration: '80-120 days',
    description: 'Maize is a versatile crop grown globally. It requires warm weather and well-drained soils. It is moderately drought-tolerant but yields best with consistent moisture.',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    image: 'cotton-plant',
    soil: 'Black Cotton, Alluvial',
    rainfall: { min: 500, max: 1000 },
    temperature: { min: 21, max: 35 },
    humidity: { min: 55, max: 75 },
    duration: '150-180 days',
    description: 'A fiber crop that prefers hot and sunny conditions. Cotton needs well-drained, fertile soils and a long frost-free period to mature.',
  },
  {
    id: 'jute',
    name: 'Jute',
    image: 'jute-stalks',
    soil: 'Alluvial, Sandy Loam',
    rainfall: { min: 1000, max: 2500 },
    temperature: { min: 24, max: 37 },
    humidity: { min: 70, max: 90 },
    duration: '120-150 days',
    description: 'Known as the "Golden Fibre," jute is a cash crop that grows well in monsoon climates. It requires high rainfall, humidity, and alluvial soils.',
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    image: 'sugarcane-field',
    soil: 'Loam, Clay Loam',
    rainfall: { min: 750, max: 1200 },
    temperature: { min: 20, max: 32 },
    humidity: { min: 70, max: 85 },
    duration: '12-18 months',
    description: 'A perennial grass used for sugar production, sugarcane requires a tropical or subtropical climate with high rainfall and plenty of sunshine.',
  },
    {
    id: 'soybean',
    name: 'Soybean',
    image: 'soybean-plant',
    soil: 'Loam, Silt Loam',
    rainfall: { min: 450, max: 700 },
    temperature: { min: 20, max: 30 },
    humidity: { min: 60, max: 75 },
    duration: '100-120 days',
    description: 'A versatile legume crop, soybean is grown for its oil and protein content. It prefers warm conditions and well-drained fertile soils.',
  },
];
