/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, SpecialOffer, Testimony, FAQItem, GalleryItem } from './types';

export const RESTAURANT_INFO = {
  name: 'Flavor Haven',
  tagline: 'Savor the Art of Fine Hyderabadi & Global Dining',
  phone: '+91 98765 43210',
  displayPhone: '+91 98765 43210',
  whatsappPhone: '919876543210', // Raw format for URL
  email: 'info@example.com',
  location: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3807.1352523992224!2d78.4042898!3d17.4292176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9135f0f3536b%3A0xe9ae7f5ef2cca63e!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  socials: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#'
  },
  hours: [
    { days: 'Monday - Thursday', hours: '11:00 AM - 11:00 PM' },
    { days: 'Friday - Sunday', hours: '11:00 AM - Midnight' },
    { days: 'Happy Hours', hours: 'Monday - Friday (4:00 PM - 7:00 PM)' }
  ],
  swiggyLink: 'https://www.swiggy.com/restaurants/flavor-haven-jubilee-hills-hyderabad-1001',
  zomatoLink: 'https://www.zomato.com/hyderabad/flavor-haven-jubilee-hills'
};

export const MENU_CATEGORIES = [
  'All',
  'Starters',
  'Main Course',
  'Biryani',
  'Chinese',
  'Fast Food',
  'Desserts',
  'Beverages'
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Tandoori Malai Brocolli',
    description: 'Crisp broccoli florets marinated in spiced cardamom-infused cream cheese, roasted in tandoor.',
    price: 325,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    isVeg: true,
    spicyLevel: 1
  },
  {
    id: 's2',
    name: 'Fiery Chettinad Paneer Tikka',
    description: 'Fresh paneer cubes steeped in fresh Chettinad spice paste, bell peppers and onions chargrilled.',
    price: 345,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    isPopular: true,
    isVeg: true,
    spicyLevel: 3
  },
  {
    id: 's3',
    name: 'Peshawari Murgh Tikka',
    description: 'Thigh chicken fillets marinated overnight in heavy cream, yogurt, pepper, lemon, and custom clay-oven spices.',
    price: 395,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    isVeg: false,
    spicyLevel: 2
  },

  // MAIN COURSE
  {
    id: 'm1',
    name: 'Paneer Lababdar',
    description: 'Cottage cheese pieces slow cooked in rich, savory, and silky tomato-cashew reduction containing fresh ginger.',
    price: 395,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop',
    rating: 4.6,
    isVeg: true,
    spicyLevel: 1
  },
  {
    id: 'm2',
    name: 'Awadhi Murgh Korma',
    description: 'Succulent chicken braised with a velvety paste made of browned onions, almonds, and warm royal spices.',
    price: 445,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    isPopular: true,
    isVeg: false,
    spicyLevel: 2
  },

  // BIRYANI
  {
    id: 'b1',
    name: 'Nizami Hyderabadi Chicken Biryani',
    description: 'Fragrant basmati rice nested over layers of spiced marinated raw chicken, slow-cooked in traditional dum method with pure ghee.',
    price: 425,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    isPopular: true,
    isVeg: false,
    spicyLevel: 3
  },
  {
    id: 'b2',
    name: 'Subz Dum Biryani',
    description: 'A vibrant medley of fresh farm vegetables, mint-coriander leaves, and long-grain basmati, layered with exotic spices under dum seal.',
    price: 375,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    isVeg: true,
    spicyLevel: 2
  },

  // CHINESE
  {
    id: 'c1',
    name: 'Chili Garlic Noodles',
    description: 'Wok-tossed noodles drenched in a rich garlic infusion, fiery home-brewed chili sauce, and colorful sliced juliennes.',
    price: 295,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop',
    rating: 4.5,
    isVeg: true,
    spicyLevel: 2
  },
  {
    id: 'c2',
    name: 'Kung Pao Chicken',
    description: 'Stir-fried sweet & spicy diced chicken accompanied by roasted crunchy peanuts, mixed peppers, and authentic Sichuan peppercorns.',
    price: 385,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    isVeg: false,
    spicyLevel: 2
  },

  // FAST FOOD
  {
    id: 'f1',
    name: 'The Haven Ultimate Craft Burger',
    description: 'Custom blend chicken/veggie patty, sharp cheddar cheese, thick-cut house pickles, caramelised sweet onions, and secret sauce on brioche.',
    price: 245,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    isPopular: true,
    isVeg: true,
    spicyLevel: 1
  },
  {
    id: 'f2',
    name: 'Stretched Sourdough Peri-Peri Pizza',
    description: 'Hand-stretched custom fermented crust, spicy red pizza sauce, fresh mozzarella ball chunks, roasted bird’s eye chilies, and peri-peri drizzle.',
    price: 495,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    isVeg: true,
    spicyLevel: 2
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Double Chocolate Mud Cake',
    description: 'Decadent multi-layered black cocoa cake served warm, collapsing under rich warm chocolate ganache and premium vanilla bean ice cream.',
    price: 265,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    isPopular: true,
    isVeg: true,
    spicyLevel: 0
  },
  {
    id: 'd2',
    name: 'Shahi Khubani Ka Meetha',
    description: 'Famous Hyderabadi slow-stewed dried apricots dessert garnished with blanched almonds and layered with heavy clotted raw cream (Malai).',
    price: 285,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    isVeg: true,
    spicyLevel: 0
  },

  // BEVERAGES
  {
    id: 'bvg1',
    name: 'Smoked Lavender Mojito',
    description: 'A botanical fusion of hand-pressed mint leaves, fresh lime juices, sweet organic sugar strings, custom lavender syrup, and natural applewood smoke.',
    price: 195,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    isVeg: true,
    spicyLevel: 0
  },
  {
    id: 'bvg2',
    name: 'Zesty Passionfruit Iced Brew',
    description: 'Cold brewed single-origin Nilgiri black tea infused with sweet passionfruit nectar, rosemary sprigs and fresh lemongrass.',
    price: 165,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop',
    rating: 4.6,
    isVeg: true,
    spicyLevel: 0
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'o1',
    title: 'Weekend Grand Dum Combo',
    description: 'Get 2 Nizami Dum Biryanis, 1 Fiery Chettinad Tikka starter, 2 Lavender Mojitos, and 1 Shahi Khubani Ka Meetha dessert.',
    discount: 'Save 20% Off',
    code: 'FHDUM20',
    badge: 'Trending Combo',
    bgGradient: 'from-amber-600 via-orange-600 to-red-700'
  },
  {
    id: 'o2',
    title: 'Student Fuel Program',
    description: 'Available Mon-Fri, 11 AM - 5 PM. Show your college ID and grab any Craft Burger, fries, and a cold Passionfruit Iced Brew.',
    discount: 'Flat ₹150 OFF',
    code: 'FHSTUDENT',
    badge: 'Weekday Exclusive',
    bgGradient: 'from-violet-700 to-indigo-800'
  },
  {
    id: 'o3',
    title: 'Royalty Loyalty pack',
    description: 'Treat your family to 4 diverse main courses, artisanal naans, any custom starters, and free choice of kid-friendly desserts.',
    discount: 'Complementary Starters',
    code: 'FHFAMILY',
    badge: 'Bestseller Pack',
    bgGradient: 'from-rose-600 to-pink-800'
  },
  {
    id: 'o4',
    title: 'Birthday Club Celebrations',
    description: 'Registered Customer Club members get a free signature Double Chocolate Mud Cake on their special day plus a dedicated luxury table.',
    discount: 'Free Premium Dessert',
    code: 'FHBIRTHDAY',
    badge: 'Member Special',
    bgGradient: 'from-cyan-700 to-blue-800'
  }
];

export const WHY_CHOOSE_US_CARDS = [
  {
    title: 'Fresh ingredients',
    description: 'We source daily organic produces, certified corn-fed meats, and ground-in-house hand-selected spices for unrivaled cleanliness.',
    iconName: 'Leaf',
    colorClass: 'text-emerald-500 bg-emerald-500/10'
  },
  {
    title: 'Lightning Fast Delivery',
    description: 'Our modern kitchen workflow pairs with our delivery network to ensure piping hot meals reach your doorstep within 30 minutes.',
    iconName: 'Bike',
    colorClass: 'text-amber-500 bg-amber-500/10'
  },
  {
    title: 'Award Winning Chefs',
    description: 'Our master culinary team boasts decades of combined experience from 5-star establishments, perfecting global and local recipes.',
    iconName: 'ChefHat',
    colorClass: 'text-blue-500 bg-blue-500/10'
  },
  {
    title: 'Honest Pricing',
    description: 'Premium quality shouldn’t mean astronomical rates. Experience five-star sensory dining crafted with transparent, approachable prices.',
    iconName: 'BadgeIndianRupee',
    colorClass: 'text-purple-500 bg-purple-500/10'
  },
  {
    title: 'Warm Family Environment',
    description: 'Enjoy elegantly spaced seating, custom warm lights, kid-friendly dining tools, and customized booths designed for group memories.',
    iconName: 'Heart',
    colorClass: 'text-rose-500 bg-rose-500/10'
  },
  {
    title: 'Pristine Hygiene Standard',
    description: '100% open-view kitchen with WHO-level sterilization parameters, constant staff gloves/caps adherence, and regular deep sanitization.',
    iconName: 'Sparkles',
    colorClass: 'text-teal-500 bg-teal-500/10'
  }
];

export const TESTIMONIALS: Testimony[] = [
  {
    id: 't1',
    name: 'Rohan Sharma',
    role: 'Food Critic, Hyderabad Eats',
    review: 'The Nizami Hyderabadi Dum Biryani here is absolutely pristine. Every single grain of basmati has absorbed the delicate cardamom and saffron flavors. The chicken falls off the bone. A true 5-star culinary masterpiece in Jubilee Hills!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=facearea&facepad=2'
  },
  {
    id: 't2',
    name: 'Priyanka Reddy',
    role: 'Local Guide & Culinary Enthusiast',
    review: 'Flavor Haven has become our go-to family dining spot! The kids love the craft burgers, and my parents can’t stop raving about the Paneer Lababdar. Excellent service, clean open kitchen, and incredibly hygienic!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=facearea&facepad=2'
  },
  {
    id: 't3',
    name: 'Anirudh Varma',
    role: 'Software Architect, Hitec City',
    review: 'Joined their Customer Club last month. The birthday discount and the loyalty program stamps are super easy to redeem. Getting a free chocolate mud cake felt so festive. The passionfruit iced brew is out of this world!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=facearea&facepad=2'
  },
  {
    id: 't4',
    name: 'Meera Deshmukh',
    role: 'Event Designer',
    review: 'Stunning visual layout, premium table setups, and flawless event hosting! Organized my daughter’s birthday party in their private zone. The Peshawari Murgh Tikka was the talk of the night. Fully worth every rupee!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=facearea&facepad=2'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'food',
    title: 'Exquisite Plating of Tandoori Starters',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g2',
    category: 'dining',
    title: 'Stunning Warm Velvet Dinette Setup',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g3',
    category: 'kitchen',
    title: 'Chef Preparing Sizzling Flame Wok Noodles',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g4',
    category: 'events',
    title: 'Magical Candlelit Private Family Banquet',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g5',
    category: 'food',
    title: 'Dum Biryani with Crisp Saffron Accents',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g6',
    category: 'dining',
    title: 'Intimate Cozy Corner for Couples’ Date Night',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What areas in Hyderabad do you deliver to directly?',
    answer: 'We offer free direct home delivery within a 6 km radius of Jubilee Hills, including Madhapur, Gachibowli, Banjara Hills, and Film Nagar. For other areas in Hyderabad, you can comfortably order through Swiggy and Zomato or contact us via WhatsApp.'
  },
  {
    id: 'faq2',
    question: 'How does the Table Reservation system work and can we cancel?',
    answer: 'Simply fill out our premium Reservation Form specifying the date, time, and number of guests. Our system holds your table instantly and sends you a confirmation. To change or cancel, simply tap the WhatsApp link, call us directly, or let us know at least 1 hour prior to help us arrange.'
  },
  {
    id: 'faq3',
    question: 'Do you offer catering services for private events?',
    answer: 'Yes! We offer grand authentic multi-cuisine live-counter catering with personalized menus for housewarming parties, birthdays, corporate lunches, and family gatherings across Hyderabad. Get in touch via email or WhatsApp for a custom quotation.'
  },
  {
    id: 'faq4',
    question: 'What payment methods do you support at Flavor Haven?',
    answer: 'We support all major payment types including cash on site, credit/debit cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), and instant bank transfers.'
  }
];
