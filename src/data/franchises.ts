import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Building2, 
  Calendar,
  Laptop,
  Shield,
  Zap,
  Globe,
  Award,
  Truck,
  Coffee,
  ShoppingBag,
  Heart,
  Car
} from 'lucide-react';

export interface Franchise {
  id: string;
  title: string;
  category: string;
  image: string;
  investment: string;
  profit: string;
  location: string;
  description: string;
  setupTime: string;
  features: string[];
  stats: {
    label: string;
    value: string;
    icon: any;
  }[];
}

export const ALL_FRANCHISES: Franchise[] = [
  {
    id: '1',
    title: 'Burger King Express',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1200',
    investment: '$50,000 - $100,000',
    profit: '25% - 30% Annually',
    location: 'Global Availability',
    setupTime: '3 - 6 Months',
    description: 'Burger King Express is a streamlined version of the classic Burger King restaurant, designed for high-traffic locations like airports, train stations, and shopping malls. This model focuses on speed, efficiency, and a curated menu of fan favorites.',
    features: [
      'Comprehensive training program',
      'Site selection and design assistance',
      'Marketing and advertising support',
      'Supply chain management',
      'Ongoing operational guidance',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$450k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '4 - 8', icon: Users },
      { label: 'Min. Area', value: '500 sqft', icon: Building2 },
      { label: 'Contract', value: '10 Years', icon: Calendar },
    ]
  },
  {
    id: '2',
    title: 'TechFix Solutions',
    category: 'Services',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200',
    investment: '$20,000 - $40,000',
    profit: '40% - 50% Annually',
    location: 'Nationwide',
    setupTime: '1 - 2 Months',
    description: 'TechFix Solutions is a premium gadget repair and IT support franchise. We specialize in high-end smartphone repairs, laptop servicing, and smart home installations. Our business model is built on high recurring revenue and expert technical support.',
    features: [
      'Advanced technical training',
      'Proprietary diagnostic software',
      'Inventory management system',
      'Digital marketing toolkit',
      'Remote IT support platform',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$280k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '2 - 3', icon: Users },
      { label: 'Min. Area', value: '300 sqft', icon: Building2 },
      { label: 'Contract', value: '5 Years', icon: Calendar },
    ]
  },
  {
    id: '3',
    title: 'Urban Mart',
    category: 'Retail',
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&q=80&w=1200',
    investment: '$80,000 - $150,000',
    profit: '15% - 20% Annually',
    location: 'Regional Centers',
    setupTime: '4 - 8 Months',
    description: 'Urban Mart is a modern convenience store franchise focusing on organic products, tech-enabled shopping, and community-centric retail. We provide a premium shopping experience for the modern urban dweller.',
    features: [
      'Automated inventory tracking',
      'Organic supplier network',
      'Smart checkout systems',
      'Local community marketing',
      'Eco-friendly store design',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$600k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '5 - 10', icon: Users },
      { label: 'Min. Area', value: '1200 sqft', icon: Building2 },
      { label: 'Contract', value: '15 Years', icon: Calendar },
    ]
  },
  {
    id: '4',
    title: 'FitLife Gym',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    investment: '$100,000 - $200,000',
    profit: '30% - 40% Annually',
    location: 'Urban Centers',
    setupTime: '6 - 12 Months',
    description: 'FitLife Gym offers a high-end fitness experience with state-of-the-art equipment, personalized training programs, and a strong community focus. Our franchise model is designed for scalability and member retention.',
    features: [
      'Equipment leasing support',
      'Trainer certification program',
      'Member management app',
      'National brand marketing',
      'Facility design standards',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$850k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '8 - 15', icon: Users },
      { label: 'Min. Area', value: '5000 sqft', icon: Building2 },
      { label: 'Contract', value: '20 Years', icon: Calendar },
    ]
  },
  {
    id: '5',
    title: 'EcoWash Auto',
    category: 'Services',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=1200',
    investment: '$30,000 - $60,000',
    profit: '35% - 45% Annually',
    location: 'Suburban Areas',
    setupTime: '2 - 4 Months',
    description: 'EcoWash Auto is a waterless car wash franchise using eco-friendly products and mobile service units. We bring premium car care directly to the customer, reducing overhead and environmental impact.',
    features: [
      'Mobile unit outfitting',
      'Eco-product supply chain',
      'Booking & CRM software',
      'Operational training',
      'Territory protection',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$180k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '2 - 4', icon: Users },
      { label: 'Min. Area', value: 'Mobile', icon: Car },
      { label: 'Contract', value: '5 Years', icon: Calendar },
    ]
  },
  {
    id: '6',
    title: 'Coffee Bloom',
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1200',
    investment: '$40,000 - $80,000',
    profit: '20% - 25% Annually',
    location: 'Metro Areas',
    setupTime: '3 - 5 Months',
    description: 'Coffee Bloom is a specialty coffee shop focusing on direct-trade beans, minimalist aesthetic, and expert brewing techniques. We provide a sanctuary for coffee lovers in the heart of the city.',
    features: [
      'Barista training excellence',
      'Direct-trade bean sourcing',
      'Interior design package',
      'POS & loyalty system',
      'Seasonal menu development',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$320k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '3 - 6', icon: Users },
      { label: 'Min. Area', value: '800 sqft', icon: Building2 },
      { label: 'Contract', value: '10 Years', icon: Calendar },
    ]
  },
  {
    id: '7',
    title: 'LogiTrans Express',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
    investment: '$60,000 - $120,000',
    profit: '18% - 22% Annually',
    location: 'National Network',
    setupTime: '4 - 6 Months',
    description: 'LogiTrans Express is a tech-enabled logistics and last-mile delivery franchise. We provide end-to-end supply chain solutions for e-commerce businesses and local retailers.',
    features: [
      'Fleet management software',
      'Route optimization AI',
      'Warehouse management system',
      'National client contracts',
      'Driver training & safety',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$750k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '10 - 20', icon: Users },
      { label: 'Min. Area', value: '2500 sqft', icon: Building2 },
      { label: 'Contract', value: '10 Years', icon: Calendar },
    ]
  },
  {
    id: '8',
    title: 'Prime Realty',
    category: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200',
    investment: '$15,000 - $30,000',
    profit: '50% - 70% Annually',
    location: 'Global',
    setupTime: '1 - 2 Months',
    description: 'Prime Realty is a modern real estate brokerage franchise. We combine traditional expertise with cutting-edge digital marketing and virtual tour technology to provide a superior property buying experience.',
    features: [
      'CRM & lead generation',
      'Virtual tour technology',
      'Legal & compliance support',
      'Global referral network',
      'Brand marketing assets',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$400k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '2 - 5', icon: Users },
      { label: 'Min. Area', value: 'Virtual/Office', icon: Building2 },
      { label: 'Contract', value: '5 Years', icon: Calendar },
    ]
  },
  {
    id: '9',
    title: 'Precision Auto',
    category: 'Automotive',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1200',
    investment: '$120,000 - $250,000',
    profit: '20% - 30% Annually',
    location: 'High-Traffic Zones',
    setupTime: '6 - 9 Months',
    description: 'Precision Auto is a full-service automotive repair and maintenance franchise. We use state-of-the-art diagnostic equipment and certified technicians to provide reliable service for all vehicle makes and models.',
    features: [
      'Master technician training',
      'Advanced diagnostic tools',
      'Customer loyalty program',
      'Fleet service contracts',
      'Nationwide warranty',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$1.2M/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '6 - 12', icon: Users },
      { label: 'Min. Area', value: '3500 sqft', icon: Building2 },
      { label: 'Contract', value: '15 Years', icon: Calendar },
    ]
  },
  {
    id: '10',
    title: 'Wellness Hub',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
    investment: '$45,000 - $90,000',
    profit: '30% - 45% Annually',
    location: 'Community Centers',
    setupTime: '3 - 5 Months',
    description: 'Wellness Hub is a holistic health and wellness center franchise. We offer a range of services including yoga, meditation, nutrition counseling, and massage therapy in a serene, modern environment.',
    features: [
      'Holistic health training',
      'Serene interior design',
      'Booking & membership app',
      'Local wellness events',
      'Product retail support',
    ],
    stats: [
      { label: 'Avg. Revenue', value: '$350k/yr', icon: TrendingUp },
      { label: 'Staff Required', value: '4 - 8', icon: Users },
      { label: 'Min. Area', value: '1500 sqft', icon: Building2 },
      { label: 'Contract', value: '10 Years', icon: Calendar },
    ]
  },
];
