import { Mountain, Coffee, Wifi, Instagram, Facebook, Star } from 'lucide-react';
import { Feature, MenuCategory, SocialLink } from './types';

export const COMPANY_INFO = {
  name: "Coffee Bear Silverton",
  phone: "(970) 710-8182",
  email: "coffeebearsilverton@gmail.com",
  address: "1309 Greene St. Silverton, CO 81433",
  hours: {
    weekdays: "6:30am - 1:00pm",
    weekends: "6:30am - 3:00pm"
  }
};

export const FEATURES: Feature[] = [
  {
    title: "The Views",
    description: "Experience Silverton's only rooftop patio. Sip your morning brew surrounded by the breathtaking 360-degree panorama of the San Juan Mountains.",
    icon: Mountain
  },
  {
    title: "The Vibe",
    description: "Two levels of rustic-modern indoor seating provide a cozy refuge. With fast WiFi and ample outlets, it's your perfect high-altitude office or relaxation zone.",
    icon: Wifi
  },
  {
    title: "The Goods",
    description: "We proudly serve Kaladi Brothers Coffee alongside our famous housemade 'Bonfire Burritos' and a rotation of fresh, scratch-made pastries.",
    icon: Coffee
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    title: "Coffee Bar",
    items: [
      { name: "Dark Star Drip", description: "Rich, bold, and perfect for the mountains.", price: "$3.50", highlight: true },
      { name: "Altitude Latte", description: "Double shot espresso with steamed milk.", price: "$5.00" },
      { name: "Dirty Chai", description: "Spicy chai tea latte with a shot of espresso.", price: "$6.00" },
      { name: "Flat White", description: "Micro-foam velvety texture, double ristretto.", price: "$5.00" }
    ]
  },
  {
    title: "Fuel & Food",
    items: [
      { name: "Bonfire Burrito (Classic)", description: "Eggs, bacon, potatoes, cheese, house salsa.", price: "$9.00", highlight: true },
      { name: "Green Chile Veggie", description: "Eggs, potatoes, cheese, vegetarian green chile.", price: "$8.50" },
      { name: "Vegan Mountain", description: "Spiced tofu scramble, potatoes, black beans, green chile.", price: "$9.00" },
      { name: "Bear Claw Pastry", description: "Freshly baked house specialty.", price: "$4.50" }
    ]
  },
  {
    title: "Non-Coffee",
    items: [
      { name: "Botanical Soda", description: "House-made syrups with sparkling water.", price: "$4.00" },
      { name: "San Juan Hot Cocoa", description: "Rich chocolate ganache with steamed milk.", price: "$4.50" },
      { name: "Golden Milk", description: "Turmeric, ginger, honey, and oat milk.", price: "$5.50" }
    ]
  }
];

export const SOCIALS: SocialLink[] = [
  { platform: "Instagram", url: "https://www.instagram.com/coffeebearsilverton", icon: Instagram },
  { platform: "Facebook", url: "https://www.facebook.com/coffeebearsilverton", icon: Facebook },
  { platform: "Yelp", url: "https://www.yelp.com/biz/coffee-bear-silverton-silverton", icon: Star }
];