export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Mansion' | 'Apartment';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  category: 'Modern' | 'Classic' | 'Futuristic';
  description: string;
  amenities: string[];
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Lutyens Conservatory',
    price: 1850000000,
    location: 'Lutyens\' Delhi, New Delhi',
    type: 'Mansion',
    beds: 8,
    baths: 9,
    sqft: 22000,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1200',
    category: 'Classic',
    description: 'A towering colonial-era masterpiece nestled within New Delhi\'s ultra-secure diplomatic enclave. Features manicured Mughal gardens, soaring imperial pillars, a private 12-car carriage courtyard, and a pristine Carrara marble prayer hall.',
    amenities: ['12-Car Courtyard', 'Butler Quarters', 'Carrara Marble Spa', 'Protected Boundary Wall', 'Separate Z-Category Security Guard Enclosure'],
  },
  {
    id: '2',
    title: 'Malabar Spires Duplex',
    price: 950000000,
    location: 'Malabar Hill, Mumbai',
    type: 'Penthouse',
    beds: 5,
    baths: 6,
    sqft: 9500,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
    category: 'Futuristic',
    description: 'A spectacular sky-mansion towering over the Arabian Sea. This spectacular dual-level residence includes an overhanging cantilevered pool, direct biometric private elevators, and automated voice climate zones.',
    amenities: ['Private Elevator', 'Sea Facing Cantilevered Pool', 'Smart Automation Suite', 'Gymnasium', '24/7 Elite Concierge Service'],
  },
  {
    id: '3',
    title: 'Umaid Heritage Palace',
    price: 1250000000,
    location: 'Udaipur, Rajasthan',
    type: 'Mansion',
    beds: 9,
    baths: 11,
    sqft: 32000,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    category: 'Classic',
    description: 'An expansive lakeside citadel crafted in ornate Jodhpur red-sandstone and finished with gold leaf arches. Features panoramic views of Lake Pichola and a royal private dynamic boat dock.',
    amenities: ['Lake Pichola Boat Dock', 'Sandstone Stepwell Pool', 'Imperial Banqueting Hall', 'Staff Quarters for 20', 'Underground Vault'],
  },
  {
    id: '4',
    title: 'The Alibaug Sanctuary',
    price: 480000000,
    location: 'Alibaug, Maharashtra',
    type: 'Villa',
    beds: 6,
    baths: 7,
    sqft: 11000,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    category: 'Modern',
    description: 'A tropical-modern oasis framed by pristine coconut groves and basalt-stone channels. Designed with massive floor-to-ceiling glass and seamless access to the surrounding sandy private beach path.',
    amenities: ['Private Beach Pathway', 'Olympic Lap Pool', 'Lotus Pond Courtyard', 'Solar Micro-Grid', 'Outdoor Teak Pavilions'],
  },
  {
    id: '5',
    title: 'Goa Coconut Coco Grove',
    price: 350000000,
    location: 'Candolim, Goa',
    type: 'Villa',
    beds: 5,
    baths: 6,
    sqft: 7800,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    category: 'Modern',
    description: 'A visually striking contemporary coastal retreat with dynamic Indo-Portuguese design infusions. Overlooks a quiet mangrove estuary, providing supreme peace, private sundecks, and open air garden decks.',
    amenities: ['Portuguese Veranda Block', 'Vantage View Estuary Deck', 'Teakwood Architecture', 'Tropical Landscaping', 'Spice Garden Lounge'],
  },
  {
    id: '6',
    title: 'Sadashivanagar Technosphere',
    price: 550000000,
    location: 'Sadashivanagar, Bengaluru',
    type: 'Villa',
    beds: 5,
    baths: 5.5,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    category: 'Futuristic',
    description: 'A magnificent tech-mansion boasting state-of-the-art responsive facades, voice-controlled climate controls, geothermal ground cooling arrays, and a rooftop astronomical observatory.',
    amenities: ['Geothermal Cooling System', 'Responsive Kinetic Facade', 'Smart Greenhouse', 'Home Theater Suite', 'Tesla Solar Roof Wall'],
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Vikram Aditya Birla',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1519085184909-b8552b047514?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Aishwarya Sen',
    role: 'Head of Luxury Portfolios',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Karan Malhotra',
    role: 'Wealth Advisory Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
  }
];

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'Capital Preservation: The Rise of Super-Prime Real Estate in India',
    date: 'May 10, 2026',
    excerpt: 'Examining how prominent families are channeling capital into heritage bungalows in Lutyens\' Delhi and Malabar Hill flats.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'The Alibaug Advantage: The Evolution of Ultra-Premium Secluded Living',
    date: 'April 22, 2026',
    excerpt: 'An elite analysis of the luxurious ocean-adjacent estates growing in demand just minutes away from Mumbai by catamaran.',
    image: 'https://images.unsplash.com/photo-1449156003053-c3ca321ea4bc?auto=format&fit=crop&q=80&w=800',
  }
];
