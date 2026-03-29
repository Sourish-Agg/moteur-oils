import { Product, StatItem } from './types';

export const COMPANY_DETAILS = {
  address: "LubriGen Industries, G-1/353B RIICO Indl Area, Chopanki, Distt Khairthal, Rajasthan 301019",
  email: "Lubrigenindustriesbhiwadi@gmail.com",
  phone: "+91-95555 94610"
};

export const PRODUCTS: Product[] = [
  // --- Diesel / Heavy Duty ---
  {
    id: 'd1',
    name: 'MOTEUR 15W-40 API CH-4',
    category: 'diesel-oil',
    description: 'Premium quality diesel engine oil designed for severe performance requirements of new generation commercial vehicles. Provides protection against oxidative thickening.',
    features: ['API CH-4', '500 Hours Service', '50% Extra Life', 'Soot Control'],
  },
  
  // --- Motorcycle Oils ---
  {
    id: 'm1',
    name: 'MOTEUR 4T Premium 20W-40',
    category: 'motorcycle-oil',
    description: 'High performance engine oil for 4-stroke 2/3 wheelers. Blended from high viscosity index base stocks with synthetic technology.',
    features: ['API SL', 'JASO MA-2', 'Synthetic Technology', 'High Power Output'],
  },
  {
    id: 'm2',
    name: 'MOTEUR 10W-30 4T',
    category: 'motorcycle-oil',
    description: 'Premium motorcycle engine oil ensuring marvelous overall engine cleanliness, improved engine life, and higher fuel efficiency.',
    features: ['API SN', 'JASO MA-2', 'Fuel Efficient', 'Synthetic Technology'],
  },
  {
    id: 'm3',
    name: 'MOTEUR Active 20W-40 4T',
    category: 'motorcycle-oil',
    description: 'The "Heart Beat of Your Machinery". Superior detergent type lubricating oil meeting high API performance levels.',
    features: ['API SM', 'JASO MA-2', 'Low Engine Deposit', 'Extended Drain Interval'],
  },
  {
    id: 'm4',
    name: 'MOTEUR 4-T PLUS 20W-40',
    category: 'motorcycle-oil',
    description: 'Genuine 4-stroke engine oil with "Lube Saving Technology". Specially formulated for Hero, TVS, Yamaha, and Kawasaki engines.',
    features: ['API SM', 'JASO MA-2', 'Lube Saving Tech', 'Outstanding Antiwear'],
  },

  // --- Gear Oils ---
  {
    id: 'g1',
    name: 'MOTEUR EP-90 Gear Oil',
    category: 'gear-oil',
    description: 'Extreme pressure automotive gear lubricants. Protects against wear due to good EP characteristics and oxidation stability.',
    features: ['API GL-4', 'Extreme Pressure', 'Anti-Rust', 'Long Service Life'],
  },
  {
    id: 'g2',
    name: 'MOTEUR EP-140 Gear Oil',
    category: 'gear-oil',
    description: 'Heavy duty extreme pressure gear oil designed for severe operating conditions and high temperature stability.',
    features: ['API GL-4', 'High Temp Stability', 'Corrosion Protection'],
  },
  {
    id: 'g3',
    name: 'MOTEUR 85W-140 Gear Oil',
    category: 'gear-oil',
    description: 'High performance gear oil meeting API GL-5 standards. Ideal for heavy duty differentials and shock load protection.',
    features: ['API GL-5', 'Shock Load Protection', 'Severe Duty'],
  },
  {
    id: 'g4',
    name: 'MOTEUR ATF Tq',
    category: 'gear-oil',
    description: 'Multipurpose power transmission fluid for automotive power steering, hydraulic systems, and hydrostatic drives.',
    features: ['Power Steering', 'Smooth Shifting', 'Hydrostatic Drives'],
  },

  // --- Coolant ---
  {
    id: 'c1',
    name: 'MOTEUR Extended Life Coolant',
    category: 'coolant',
    description: 'Premium Long Life Coolant (1:4 Mix). Anti-overheating, anti-rust, and compatible with all metal pump parts.',
    features: ['1:4 Mix Ratio', 'Anti-Boiling', 'Rubber Friendly', 'All Season'],
  },

  // --- Grease & Industrial (Retained from previous data) ---
  {
    id: 'gr1',
    name: 'MOTEUR MP3 / AP3 Grease',
    category: 'grease',
    description: 'Premium quality lithium based grease for wheel bearings and industrial applications. High drop point and mechanical stability.',
    features: ['High Drop Point', 'Water Resistant', 'Long Life'],
  },
  {
    id: 'i1',
    name: 'MOTEUR Hydraulic 68',
    category: 'industrial',
    description: 'Anti-wear hydraulic fluid for high-pressure industrial systems.',
    features: ['Oxidation Stability', 'Anti-Wear', 'Filterability'],
  }
];

export const COMPANY_STATS: StatItem[] = [
  { label: "Active Distributors", value: "82+", description: "Across North, Central & West India" },
  { label: "Manufacturing", value: "4,000", description: "Sq. Ft. Facility in Bhiwadi" },
  { label: "Founder Exp.", value: "27+", description: "Years in Lubricant Industry" },
  { label: "Established", value: "2018", description: "Driving Export Growth" },
];