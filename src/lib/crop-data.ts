
export type Crop = {
  id: string;
  name: string;
  image: string;
  soil: string[];
  rainfall: { min: number; max: number };
  temperature: { min: number; max: number };
  humidity: { min: number; max: number };
  duration: string;
  description: string;
  states: string[];
  bestCities: string[];
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
  yield: string;
  pesticides: string[];
  treatment: string[];
};

export const crops: Crop[] = [
  {
    id: 'rice',
    name: 'Rice',
    image: 'rice-paddy',
    soil: ['Clayey', 'Loamy', 'Alluvial'],
    rainfall: { min: 1200, max: 2500 },
    temperature: { min: 20, max: 37 },
    humidity: { min: 70, max: 85 },
    duration: '90-150 days',
    description: 'A staple food for over half the world\'s population, thriving in warm, humid climates.',
    states: ["West Bengal", "Punjab", "Uttar Pradesh", "Andhra Pradesh", "Bihar"],
    bestCities: ["Kolkata", "Ludhiana", "Lucknow", "Patna"],
    season: "Kharif",
    yield: "3.5–4.0 t/ha",
    pesticides: ["Triazophos", "Cartap Hydrochloride"],
    treatment: ["Water management", "Fertilizer NPK 20-20-0"]
  },
  {
    id: 'wheat',
    name: 'Wheat',
    image: 'wheat-field',
    soil: ['Loamy', 'Clay Loam', 'Black Cotton'],
    rainfall: { min: 300, max: 900 },
    temperature: { min: 10, max: 25 },
    humidity: { min: 40, max: 70 },
    duration: '110-130 days',
    description: 'A key cereal grain grown in temperate climates.',
    states: ["Punjab", "Haryana", "Uttar Pradesh", "Madhya Pradesh", "Rajasthan"],
    bestCities: ["Amritsar", "Hisar", "Jaipur", "Indore"],
    season: "Rabi",
    yield: "3.0–3.5 t/ha",
    pesticides: ["Carbendazim", "Mancozeb"],
    treatment: ["Crop rotation", "Fertilizer NPK 20-10-10"]
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    image: 'maize-plantation',
    soil: ['Sandy Loam', 'Loamy', 'Alluvial'],
    rainfall: { min: 600, max: 1100 },
    temperature: { min: 21, max: 32 },
    humidity: { min: 60, max: 80 },
    duration: '80-120 days',
    description: 'A versatile crop grown globally, requiring warm weather.',
    states: ["Karnataka", "Madhya Pradesh", "Bihar", "Andhra Pradesh"],
    bestCities: ["Davanagere", "Chhindwara", "Begusarai"],
    season: "Kharif",
    yield: "2.5–3.0 t/ha",
    pesticides: ["Atrazine", "Carbofuran"],
    treatment: ["Weed management", "Adequate irrigation"]
  },
  {
    id: 'cotton',
    name: 'Cotton',
    image: 'cotton-plant',
    soil: ['Black Cotton', 'Alluvial', 'Red Sandy Loam'],
    rainfall: { min: 500, max: 1000 },
    temperature: { min: 21, max: 35 },
    humidity: { min: 55, max: 75 },
    duration: '150-180 days',
    description: 'A fiber crop that prefers hot, sunny conditions.',
    states: ["Gujarat", "Maharashtra", "Telangana", "Rajasthan"],
    bestCities: ["Nagpur", "Aurangabad", "Adilabad"],
    season: "Kharif",
    yield: "0.5–0.7 t/ha",
    pesticides: ["Imidacloprid", "Acetamiprid"],
    treatment: ["Bollworm management", "Defoliation before harvest"]
  },
  {
    id: 'jute',
    name: 'Jute',
    image: 'jute-stalks',
    soil: ['Alluvial', 'Sandy Loam'],
    rainfall: { min: 1000, max: 2500 },
    temperature: { min: 24, max: 37 },
    humidity: { min: 70, max: 90 },
    duration: '120-150 days',
    description: 'Known as the "Golden Fibre," this cash crop grows well in monsoon climates.',
    states: ["West Bengal", "Bihar", "Assam", "Odisha"],
    bestCities: ["Kolkata", "Purnia", "Nagaon"],
    season: "Kharif",
    yield: "2.0–2.5 t/ha",
    pesticides: ["Endosulfan", "Fenvalerate"],
    treatment: ["Retting process control", "Pest surveillance"]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    image: 'sugarcane-field',
    soil: ['Loam', 'Clay Loam', 'Black Cotton'],
    rainfall: { min: 750, max: 1200 },
    temperature: { min: 20, max: 32 },
    humidity: { min: 70, max: 85 },
    duration: '12-18 months',
    description: 'A perennial grass for sugar production, requiring a tropical or subtropical climate.',
    states: ["Uttar Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu"],
    bestCities: ["Kolhapur", "Meerut", "Mandya"],
    season: "Perennial",
    yield: "70–100 t/ha",
    pesticides: ["Phorate", "Chlorpyrifos"],
    treatment: ["Trash mulching", "Ratoon management"]
  },
  {
    id: 'soybean',
    name: 'Soybean',
    image: 'soybean-plant',
    soil: ['Loam', 'Silt Loam', 'Clay Loam'],
    rainfall: { min: 450, max: 700 },
    temperature: { min: 20, max: 30 },
    humidity: { min: 60, max: 75 },
    duration: '100-120 days',
    description: 'A versatile legume grown for its oil and protein.',
    states: ["Madhya Pradesh", "Maharashtra", "Rajasthan"],
    bestCities: ["Indore", "Nagpur", "Kota"],
    season: "Kharif",
    yield: "1.0–1.5 t/ha",
    pesticides: ["Thiamethoxam", "Indoxacarb"],
    treatment: ["Rhizobium inoculation", "Weed-free period maintenance"]
  },
];
