export interface EyewearFrame {
  id: string;
  type: 'eyeglasses' | 'sunglasses' | 'sports';
  brand: string;
  model: string;
  shape: 'Rectangle' | 'Round' | 'Cat-Eye' | 'Aviator' | 'Square' | 'Oval';
  material: 'Plastic' | 'Metal' | 'Titanium' | 'Acetate' | 'Mixed';
  gender: 'Men' | 'Women' | 'Unisex';
  colors: { name: string; hex: string }[];
  sizes: { width: number; bridge: number; temple: number }[];
  price: number;
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  description: string;
  features: string[];
  images: string[];
  rating: number;
  reviewsCount: number;
}

export interface LensOption {
  id: string;
  type: 'Single Vision' | 'Bifocal' | 'Progressive' | 'Reading';
  material: 'Standard Plastic' | 'Polycarbonate' | 'High-Index' | 'Trivex' | 'Glass';
  coating: 'None' | 'Anti-Glare' | 'Blue Light Filter' | 'UV Protection' | 'Scratch-Resistant' | 'Photochromic';
  tint: 'Clear' | 'Light Tint' | 'Medium Tint' | 'Dark Tint' | 'Gradient';
  price: number;
  description: string;
}

export interface ContactLens {
  id: string;
  brand: string;
  model: string;
  type: 'Daily' | 'Weekly' | 'Monthly' | 'Extended Wear';
  lensType: 'Soft' | 'RGP' | 'Hybrid' | 'Scleral';
  correction: 'Nearsighted' | 'Farsighted' | 'Astigmatism' | 'Multifocal';
  price: number;
  boxQuantity: number;
  description: string;
  features: string[];
  image: string;
}

export const eyewearFramesCatalog: EyewearFrame[] = [
  {
    id: 'FRAME-001',
    type: 'eyeglasses',
    brand: 'Ray-Ban',
    model: 'Classic Aviator',
    shape: 'Aviator',
    material: 'Metal',
    gender: 'Unisex',
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Black', hex: '#000000' },
    ],
    sizes: [
      { width: 140, bridge: 14, temple: 140 },
      { width: 145, bridge: 14, temple: 145 },
    ],
    price: 250.00,
    stockStatus: 'in-stock',
    description: 'Iconic aviator design with timeless style. Perfect for both casual and professional settings.',
    features: ['Lightweight', 'Adjustable nose pads', 'Spring hinges', 'UV protection ready'],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400',
    ],
    rating: 4.8,
    reviewsCount: 1245,
  },
  {
    id: 'FRAME-002',
    type: 'eyeglasses',
    brand: 'Warby Parker',
    model: 'Haskell',
    shape: 'Rectangle',
    material: 'Acetate',
    gender: 'Men',
    colors: [
      { name: 'Tortoise', hex: '#8B4513' },
      { name: 'Crystal', hex: '#E0F2F7' },
      { name: 'Jet Black', hex: '#000000' },
    ],
    sizes: [
      { width: 142, bridge: 20, temple: 145 },
    ],
    price: 195.00,
    stockStatus: 'in-stock',
    description: 'Modern rectangular frames with a refined aesthetic. Made from premium Italian acetate.',
    features: ['Handcrafted acetate', 'Lightweight', 'Flexible hinges', 'Free home try-on'],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
    ],
    rating: 4.7,
    reviewsCount: 892,
  },
  {
    id: 'FRAME-003',
    type: 'eyeglasses',
    brand: 'Oakley',
    model: 'Gauge 8',
    shape: 'Round',
    material: 'Titanium',
    gender: 'Unisex',
    colors: [
      { name: 'Polished Black', hex: '#1a1a1a' },
      { name: 'Satin Chrome', hex: '#B0B0B0' },
    ],
    sizes: [
      { width: 144, bridge: 18, temple: 139 },
    ],
    price: 320.00,
    stockStatus: 'in-stock',
    description: 'Premium titanium frame with exceptional durability and comfort. Engineered for performance.',
    features: ['Ultra-lightweight titanium', 'No-slip grip', 'Stress-resistant', 'Lifetime warranty'],
    images: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
    ],
    rating: 4.9,
    reviewsCount: 567,
  },
  {
    id: 'FRAME-004',
    type: 'eyeglasses',
    brand: 'Prada',
    model: 'PR 17WV',
    shape: 'Cat-Eye',
    material: 'Acetate',
    gender: 'Women',
    colors: [
      { name: 'Havana', hex: '#8B4513' },
      { name: 'Red', hex: '#DC143C' },
      { name: 'Blue', hex: '#4169E1' },
    ],
    sizes: [
      { width: 140, bridge: 16, temple: 140 },
    ],
    price: 385.00,
    stockStatus: 'in-stock',
    description: 'Sophisticated cat-eye frames with Prada\'s signature elegance. A modern twist on a classic shape.',
    features: ['Designer acetate', 'Prada logo detail', 'Luxurious finish', 'Italian craftsmanship'],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
    ],
    rating: 4.6,
    reviewsCount: 342,
  },
  {
    id: 'FRAME-005',
    type: 'sunglasses',
    brand: 'Ray-Ban',
    model: 'Wayfarer Classic',
    shape: 'Square',
    material: 'Acetate',
    gender: 'Unisex',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Tortoise', hex: '#8B4513' },
      { name: 'Blue', hex: '#1E90FF' },
    ],
    sizes: [
      { width: 147, bridge: 22, temple: 150 },
    ],
    price: 180.00,
    stockStatus: 'in-stock',
    description: 'The most recognizable style in sunglasses history. Timeless design that never goes out of style.',
    features: ['100% UV protection', 'G-15 lenses', 'Iconic design', 'Durable acetate'],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400',
    ],
    rating: 4.9,
    reviewsCount: 2341,
  },
  {
    id: 'FRAME-006',
    type: 'sunglasses',
    brand: 'Maui Jim',
    model: 'Peahi',
    shape: 'Aviator',
    material: 'Titanium',
    gender: 'Unisex',
    colors: [
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Matte Black', hex: '#28282B' },
    ],
    sizes: [
      { width: 148, bridge: 20, temple: 140 },
    ],
    price: 429.00,
    stockStatus: 'in-stock',
    description: 'Premium polarized sunglasses with exceptional clarity and color enhancement.',
    features: ['PolarizedPlus2® technology', 'UV protection', 'Glare reduction', 'Lightweight titanium'],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400',
    ],
    rating: 4.9,
    reviewsCount: 789,
  },
  {
    id: 'FRAME-007',
    type: 'eyeglasses',
    brand: 'Tom Ford',
    model: 'FT5663-B',
    shape: 'Rectangle',
    material: 'Acetate',
    gender: 'Men',
    colors: [
      { name: 'Shiny Black', hex: '#000000' },
      { name: 'Havana', hex: '#8B4513' },
    ],
    sizes: [
      { width: 145, bridge: 19, temple: 145 },
    ],
    price: 495.00,
    stockStatus: 'in-stock',
    description: 'Luxury eyewear with Tom Ford\'s signature T logo. Bold yet refined design for the modern gentleman.',
    features: ['Premium acetate', 'Metal T logo', 'Adjustable nose pads', 'Luxury case included'],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
    ],
    rating: 4.7,
    reviewsCount: 456,
  },
  {
    id: 'FRAME-008',
    type: 'eyeglasses',
    brand: 'Zenni',
    model: 'Round Acetate',
    shape: 'Round',
    material: 'Acetate',
    gender: 'Unisex',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Tortoise', hex: '#8B4513' },
      { name: 'Clear', hex: '#F0F0F0' },
    ],
    sizes: [
      { width: 138, bridge: 20, temple: 142 },
    ],
    price: 69.00,
    stockStatus: 'in-stock',
    description: 'Affordable round frames with a classic look. Perfect for everyday wear.',
    features: ['Budget-friendly', 'Lightweight', 'Multiple colors', 'Virtual try-on available'],
    images: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
    ],
    rating: 4.3,
    reviewsCount: 1567,
  },
  {
    id: 'FRAME-009',
    type: 'sports',
    brand: 'Oakley',
    model: 'Radar EV Path',
    shape: 'Rectangle',
    material: 'Plastic',
    gender: 'Unisex',
    colors: [
      { name: 'Polished White', hex: '#FFFFFF' },
      { name: 'Matte Black', hex: '#28282B' },
      { name: 'Prizm Road', hex: '#FF4500' },
    ],
    sizes: [
      { width: 138, bridge: 14, temple: 133 },
    ],
    price: 210.00,
    stockStatus: 'in-stock',
    description: 'High-performance sports eyewear with enhanced field of view. Designed for athletes.',
    features: ['Prizm™ lens technology', 'No-slip Unobtainium®', 'Impact protection', 'Interchangeable lenses'],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400',
    ],
    rating: 4.8,
    reviewsCount: 923,
  },
  {
    id: 'FRAME-010',
    type: 'eyeglasses',
    brand: 'Persol',
    model: 'PO3269V',
    shape: 'Oval',
    material: 'Acetate',
    gender: 'Unisex',
    colors: [
      { name: 'Havana', hex: '#8B4513' },
      { name: 'Black', hex: '#000000' },
      { name: 'Blue', hex: '#4169E1' },
    ],
    sizes: [
      { width: 150, bridge: 21, temple: 145 },
    ],
    price: 320.00,
    stockStatus: 'low-stock',
    description: 'Italian craftsmanship meets contemporary design. Features Persol\'s patented Meflecto temples.',
    features: ['Meflecto flexible temples', 'Handcrafted', 'Iconic arrow detail', 'Italian acetate'],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
    ],
    rating: 4.8,
    reviewsCount: 654,
  },
  {
    id: 'FRAME-011',
    type: 'sunglasses',
    brand: 'Gucci',
    model: 'GG0061S',
    shape: 'Cat-Eye',
    material: 'Acetate',
    gender: 'Women',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Havana', hex: '#8B4513' },
      { name: 'Crystal', hex: '#E0F2F7' },
    ],
    sizes: [
      { width: 142, bridge: 17, temple: 145 },
    ],
    price: 420.00,
    stockStatus: 'in-stock',
    description: 'Bold cat-eye sunglasses with Gucci\'s signature web stripe detail. Statement luxury eyewear.',
    features: ['100% UV protection', 'Web stripe detail', 'Interlocking GG logo', 'Luxury packaging'],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400',
    ],
    rating: 4.7,
    reviewsCount: 398,
  },
  {
    id: 'FRAME-012',
    type: 'eyeglasses',
    brand: 'Flexon',
    model: 'Autoflex 109',
    shape: 'Rectangle',
    material: 'Titanium',
    gender: 'Men',
    colors: [
      { name: 'Gunmetal', hex: '#2C3539' },
      { name: 'Bronze', hex: '#CD7F32' },
    ],
    sizes: [
      { width: 143, bridge: 18, temple: 145 },
    ],
    price: 185.00,
    stockStatus: 'in-stock',
    description: 'Memory metal frames that return to their original shape. Virtually indestructible.',
    features: ['Shape memory metal', 'Ultra-lightweight', 'Corrosion resistant', 'Lifetime warranty'],
    images: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
    ],
    rating: 4.6,
    reviewsCount: 721,
  },
];

export const lensOptionsCatalog: LensOption[] = [
  {
    id: 'LENS-001',
    type: 'Single Vision',
    material: 'Standard Plastic',
    coating: 'None',
    tint: 'Clear',
    price: 0,
    description: 'Basic single vision lenses for distance or reading.',
  },
  {
    id: 'LENS-002',
    type: 'Single Vision',
    material: 'Polycarbonate',
    coating: 'Anti-Glare',
    tint: 'Clear',
    price: 80.00,
    description: 'Impact-resistant polycarbonate lenses with anti-reflective coating.',
  },
  {
    id: 'LENS-003',
    type: 'Progressive',
    material: 'High-Index',
    coating: 'Blue Light Filter',
    tint: 'Clear',
    price: 250.00,
    description: 'No-line multifocal lenses with blue light protection for digital device use.',
  },
  {
    id: 'LENS-004',
    type: 'Bifocal',
    material: 'Standard Plastic',
    coating: 'UV Protection',
    tint: 'Clear',
    price: 120.00,
    description: 'Traditional bifocal lenses with visible line for distance and reading.',
  },
  {
    id: 'LENS-005',
    type: 'Single Vision',
    material: 'Trivex',
    coating: 'Scratch-Resistant',
    tint: 'Light Tint',
    price: 150.00,
    description: 'Ultra-lightweight, impact-resistant lenses with scratch protection.',
  },
  {
    id: 'LENS-006',
    type: 'Progressive',
    material: 'Polycarbonate',
    coating: 'Photochromic',
    tint: 'Clear',
    price: 320.00,
    description: 'Transition lenses that darken in sunlight, with progressive multifocal design.',
  },
];

export const contactLensesCatalog: ContactLens[] = [
  {
    id: 'CL-001',
    brand: 'Acuvue',
    model: 'Oasys 1-Day',
    type: 'Daily',
    lensType: 'Soft',
    correction: 'Nearsighted',
    price: 45.99,
    boxQuantity: 30,
    description: 'Daily disposable contact lenses with HydraLuxe™ technology for all-day comfort.',
    features: ['UV protection', 'Breathable', 'Moisture-rich', 'No cleaning required'],
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
  },
  {
    id: 'CL-002',
    brand: 'Air Optix',
    model: 'Aqua',
    type: 'Monthly',
    lensType: 'Soft',
    correction: 'Nearsighted',
    price: 32.99,
    boxQuantity: 6,
    description: 'Monthly replacement lenses that allow 5 times more oxygen to your eyes.',
    features: ['High oxygen transmission', 'Deposit-resistant', 'Long-wearing comfort', 'Affordable'],
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
  },
  {
    id: 'CL-003',
    brand: 'Biofinity',
    model: 'Toric',
    type: 'Monthly',
    lensType: 'Soft',
    correction: 'Astigmatism',
    price: 68.99,
    boxQuantity: 6,
    description: 'Toric lenses for astigmatism with Aquaform® technology for natural wettability.',
    features: ['For astigmatism', 'Stable vision', 'Naturally breathable', 'Comfortable fit'],
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
  },
  {
    id: 'CL-004',
    brand: 'Acuvue',
    model: 'Moist Multifocal',
    type: 'Daily',
    lensType: 'Soft',
    correction: 'Multifocal',
    price: 52.99,
    boxQuantity: 30,
    description: 'Daily multifocal lenses for presbyopia with LACREON® technology.',
    features: ['For presbyopia', 'Moisture-rich', 'Clear vision at all distances', 'UV blocking'],
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400',
  },
];
