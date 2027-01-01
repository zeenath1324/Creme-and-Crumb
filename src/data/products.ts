import { Product } from '../types';

export const BAKERY_PRODUCTS: Product[] = [
  {
    id: 'croissant-normandie',
    name: 'Signature Butter Croissant',
    frenchName: 'Croissant au Beurre AOP',
    category: 'viennoiserie',
    price: 4.75,
    description: '72 delicate laminated layers of pure Normandy AOP butter, baked to a golden honeyed crisp with an airy, honeycomb interior.',
    ingredients: ['French T55 Flour', 'Normandy AOP Butter 84%', 'Whole Milk', 'Sea Salt', 'Cane Sugar', 'Natural Yeast'],
    allergens: ['Gluten', 'Dairy'],
    image: '/videos/croissant.jpg',
    featured: true,
    bakingNotes: 'Laminated over 3 days, baked fresh at 06:30 and 11:30 daily.',
    isDailySpecial: true
  },
  {
    id: 'chocolate-ganache-cake',
    name: 'Valrhona Strawberry Mirror Cake',
    frenchName: 'Gâteau Chocolat & Fraises Sauvages',
    category: 'cakes',
    price: 48.00,
    description: 'Triple-layer Valrhona Caraïbe 66% chocolate sponge enrobed in a rich dark chocolate drip glaze, crowned with handpicked strawberries and chocolate curls.',
    ingredients: ['Valrhona Caraïbe Chocolate', 'Organic Strawberries', 'Pasture Eggs', 'Normandy Cream', 'Madagascar Vanilla'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    image: '/videos/chocolate-cake.jpg',
    featured: true,
    bakingNotes: 'Chilled for 12 hours to develop deep cocoa notes. Available by the slice ($7.50) or whole 8-inch cake.',
    isDailySpecial: true
  },
  {
    id: 'mille-feuille-vanille',
    name: 'Madagascar Vanilla Mille-Feuille',
    frenchName: 'Mille-Feuille Pur Beurre Vanille',
    category: 'viennoiserie',
    price: 6.50,
    description: 'Three crisp caramelized puff pastry sheets layered with velvety Madagascar Bourbon vanilla mousseline, dusted with snow confectioners sugar.',
    ingredients: ['Puff Pastry (Pâte Feuilletée)', 'Bourbon Vanilla Bean', 'Custard Cream', 'Icing Sugar'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    image: '/videos/mille-feuille.jpg',
    featured: true,
    bakingNotes: 'Caramelized in the hearth deck oven for lasting crispness.',
    isDailySpecial: false
  },
  {
    id: 'country-campagne-sourdough',
    name: 'Country Campagne Sourdough',
    frenchName: 'Pain de Campagne au Levain',
    category: 'sourdough',
    price: 8.50,
    description: 'Stoneground heritage rye and wheat flour, naturally leavened with our 8-year-old sourdough mother. Blistered mahogany crust with an open, custard-like crumb.',
    ingredients: ['Stoneground Heritage Wheat', 'Organic Dark Rye', 'Filtered Well Water', 'Guérande Grey Sea Salt', 'Wild Yeast Starter'],
    allergens: ['Gluten'],
    image: '/videos/bakery-shop.jpg',
    featured: true,
    bakingNotes: '48-hour cold fermentation in banneton baskets. Hearth stone-baked at 250°C.',
    isDailySpecial: true
  },
  {
    id: 'pain-au-chocolat',
    name: 'Double Chocolate Pain au Chocolat',
    frenchName: 'Pain au Chocolat Grand Cru',
    category: 'viennoiserie',
    price: 5.25,
    description: 'Flaky Viennese laminated pastry enclosing two generous batons of 64% semi-sweet Valrhona dark chocolate.',
    ingredients: ['Normandy AOP Butter', 'Valrhona Chocolate Batons', 'French Flour', 'Fresh Milk', 'Egg Wash'],
    allergens: ['Gluten', 'Dairy', 'Eggs', 'Soy'],
    image: '/videos/croissant.jpg',
    featured: false,
    bakingNotes: 'Second batch out of oven at 09:00 AM every morning.',
    isDailySpecial: false
  },
  {
    id: 'rosemary-focaccia',
    name: 'Rosemary & Maldon Sea Salt Focaccia',
    frenchName: 'Focaccia aux Herbes & Huile d\'Olive',
    category: 'savory',
    price: 6.75,
    description: 'Deeply dimpled Italian dough steeped in cold-pressed Sicilian olive oil, finished with garden rosemary sprigs and flaky Maldon crystals.',
    ingredients: ['Tipo 00 Flour', 'Sicilian Extra Virgin Olive Oil', 'Fresh Rosemary', 'Maldon Flake Salt'],
    allergens: ['Gluten'],
    image: '/videos/bakery-shop.jpg',
    featured: false,
    bakingNotes: 'High-hydration 84% dough baked in cast-iron pans.',
    isDailySpecial: false
  },
  {
    id: 'pistachio-raspberry-eclair',
    name: 'Pistachio & Wild Raspberry Éclair',
    frenchName: 'Éclair Pistache de Bronte & Framboise',
    category: 'cakes',
    price: 6.25,
    description: 'Crisp choux pastry shell filled with roasted Bronte pistachio diplomat cream and finished with tart raspberry glaze.',
    ingredients: ['Choux Pastry', 'Bronte Pistachio Paste', 'Fresh Raspberries', 'Organic Butter', 'Eggs'],
    allergens: ['Gluten', 'Dairy', 'Eggs', 'Nuts (Pistachio)'],
    image: '/videos/mille-feuille.jpg',
    featured: false,
    bakingNotes: 'Piped fresh throughout the day.',
    isDailySpecial: false
  },
  {
    id: 'flat-white-specialty',
    name: 'Cuvée Artisan Flat White',
    frenchName: 'Café Flat White Spécialité',
    category: 'coffee',
    price: 4.50,
    description: 'Double ristretto shot of our single-origin Ethiopian washed heirloom roast, paired with micro-foamed whole Guernsey milk.',
    ingredients: ['Direct Trade Ethiopian Heirloom Coffee', 'Steamed Guernsey Milk'],
    allergens: ['Dairy (Oat/Almond milk available)'],
    image: '/videos/bakery-hero-poster.jpg',
    featured: false,
    bakingNotes: 'Pulled on our customized Synesso MVP espresso machine.',
    isDailySpecial: false
  }
];

export const DAILY_OVEN_SCHEDULE = [
  { time: '06:30 AM', item: 'Heritage Country Sourdough & Baguettes', status: 'Warm on Shelf' },
  { time: '07:30 AM', item: 'Normandy Butter Croissants & Brioche', status: 'Warm on Shelf' },
  { time: '09:00 AM', item: 'Pains au Chocolat & Almond Croissants', status: 'Fresh Batch Out' },
  { time: '11:30 AM', item: 'Focaccia, Savory Galettes & Quiches', status: 'Baking Now' },
  { time: '02:00 PM', item: 'Afternoon Baguettes & Tea Pastries', status: 'Scheduled' },
];
