import { MenuItem, ComboItem, Review, GalleryItem } from '../types';

export const RESTAURANT_INFO = {
  name: 'THE GOLDEN FOOD',
  tagline: 'Every Bite Has a Superpower. Every Meal Is an Adventure.',
  subtitle: 'Enter the world of great taste in the historic city of Agra',
  phone: '9090909090',
  formattedPhone: '+91 9090909090',
  whatsappNumber: '9190909090',
  email: 'thegoldenfoodagra@gmail.com',
  address: {
    street: 'Plot 14, Fatehabad Road, Near Taj Nagri Phase-1',
    city: 'Agra',
    state: 'Uttar Pradesh',
    pincode: '282001',
    country: 'India',
    landmark: '5 Minutes from the Eastern Gate of Taj Mahal Corridor'
  },
  timings: {
    days: 'Monday to Sunday',
    hours: '11:00 AM – 11:30 PM',
    kitchenCloses: '11:00 PM'
  },
  social: {
    instagram: 'https://instagram.com/thegoldenfood_agra',
    facebook: 'https://facebook.com/thegoldenfoodagra',
    youtube: 'https://youtube.com/@thegoldenfoodagra'
  },
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113579.78746067645!2d77.93998153322197!3d27.176670114008126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39747121d702ff6d%3A0xdd2ae4803f767dde!2sFatehabad%20Rd%2C%20Agra%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
};

export const MENU_CATEGORIES = [
  'All',
  'Burgers',
  'Pizza',
  'Sandwiches',
  'Pasta',
  'French Fries',
  'Momos',
  'Mocktails',
  'Cold Coffee',
  'Shakes',
  'Desserts',
] as const;

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS
  {
    id: 'b1',
    name: 'Golden Classic Burger',
    category: 'Burgers',
    price: 149,
    originalPrice: 179,
    description: 'Crispy seasoned herb potato patty, farm-fresh lettuce, molten golden cheddar, caramelized onions and our hero garlic aioli.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 1,
    rating: 4.8,
    reviewCount: 142,
    preparationTime: '12-15 min',
    badge: 'Popular',
    ingredients: ['Sesame Brioche Bun', 'Golden Herb Patty', 'Cheddar Slice', 'Pickles', 'Chef Aioli']
  },
  {
    id: 'b2',
    name: 'Super Cheese Burger',
    category: 'Burgers',
    price: 179,
    originalPrice: 209,
    description: 'Double melted Monterey Jack & sharp cheddar lava over a flame-grilled spiced patty with smoky BBQ relish.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 1,
    rating: 4.9,
    reviewCount: 215,
    preparationTime: '15 min',
    badge: 'Bestseller',
    ingredients: ['Dual Cheese Melt', 'Grilled Patty', 'Crunchy Greens', 'Smoked Relish']
  },
  {
    id: 'b3',
    name: 'Double Trouble Burger',
    category: 'Burgers',
    price: 219,
    originalPrice: 259,
    description: 'Two massive power patties, triple cheese layers, jalapeño fire relish, onion crisps, and molten golden cheese injection.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.9,
    reviewCount: 189,
    preparationTime: '18 min',
    badge: 'Super Size',
    ingredients: ['Two Crispy Patties', '3x Cheddar', 'Spicy Jalapeños', 'Chipotle Fire Sauce']
  },
  {
    id: 'b4',
    name: 'Vibranium Crispy Paneer Burger',
    category: 'Burgers',
    price: 189,
    originalPrice: 229,
    description: 'Thick marinated cottage cheese block dredged in crunchy spice crust, topped with tandoori mayo and crunchy slaw.',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.7,
    reviewCount: 98,
    preparationTime: '15 min',
    ingredients: ['Panko Crusted Paneer', 'Tandoori Garlic Spread', 'Purple Cabbage Slaw']
  },

  // PIZZA
  {
    id: 'p1',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 199,
    originalPrice: 239,
    description: 'Classic Napoli crushed San Marzano herb sauce, 100% fior di latte mozzarella stretch, fresh basil, and extra virgin olive oil drizzle.',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 176,
    preparationTime: '15-20 min',
    badge: 'Italian Classic'
  },
  {
    id: 'p2',
    name: 'Farm Fresh Pizza',
    category: 'Pizza',
    price: 249,
    originalPrice: 289,
    description: 'Crisp bell peppers, golden American corn, button mushrooms, sliced black olives, red onions and stretchy mozzarella.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 1,
    rating: 4.9,
    reviewCount: 164,
    preparationTime: '18 min',
    badge: 'Customer Choice'
  },
  {
    id: 'p3',
    name: 'Golden Special Pizza',
    category: 'Pizza',
    price: 299,
    originalPrice: 349,
    description: 'Our crowned flagship: herb paneer chunks, charred capsicum, baby corn, sun-dried tomatoes, roasted garlic, and a molten golden cheese-burst crust.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 5.0,
    reviewCount: 310,
    preparationTime: '20 min',
    badge: 'Chef Signature'
  },
  {
    id: 'p4',
    name: 'Fiery Inferno Pepper Pizza',
    category: 'Pizza',
    price: 269,
    originalPrice: 319,
    description: 'Paprika rubbed paneer, ghost chili flakes, sliced jalapeños, red paprika, and cooling mozzarella cream.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 3,
    rating: 4.7,
    reviewCount: 112,
    preparationTime: '18 min'
  },

  // SANDWICHES
  {
    id: 's1',
    name: 'Superhero Club Sandwich',
    category: 'Sandwiches',
    price: 159,
    originalPrice: 189,
    description: 'Triple-decker toasted sandwich packed with spicy corn, spiced mash, cucumber ribbons, cheese slice, and green mint chutney.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 1,
    rating: 4.7,
    reviewCount: 84,
    preparationTime: '12 min'
  },
  {
    id: 's2',
    name: 'Paneer Tikka Grill Sandwich',
    category: 'Sandwiches',
    price: 179,
    originalPrice: 209,
    description: 'Charcoal-spiced cottage cheese cubes, bell pepper juliennes, mozzarella blanket, grilled between herb butter multi-grain slices.',
    image: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.9,
    reviewCount: 130,
    preparationTime: '14 min',
    badge: 'Grill Master'
  },

  // PASTA
  {
    id: 'pa1',
    name: 'Creamy Golden Alfredo Pasta',
    category: 'Pasta',
    price: 199,
    originalPrice: 239,
    description: 'Silky rich Parmesan cream sauce with roasted garlic butter, sautéed wild mushrooms, and fresh Italian parsley over penne.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 95,
    preparationTime: '16 min',
    badge: 'Creamy Delight'
  },
  {
    id: 'pa2',
    name: 'Spicy Red Hero Arrabbiata',
    category: 'Pasta',
    price: 189,
    originalPrice: 219,
    description: 'Penne tossed in fiery San Marzano tomato ragout, chili flakes, Kalamata olives, crushed garlic, and grated parmesan.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.7,
    reviewCount: 78,
    preparationTime: '15 min'
  },

  // FRENCH FRIES & SIDES
  {
    id: 'f1',
    name: 'Classic French Fries',
    category: 'French Fries',
    price: 99,
    originalPrice: 129,
    description: 'Golden cut potato fries fried to supersonic crispness, tossed in sea salt, served with tangy superhero dip.',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.6,
    reviewCount: 198,
    preparationTime: '8-10 min'
  },
  {
    id: 'f2',
    name: 'Peri Peri Fries',
    category: 'French Fries',
    price: 129,
    originalPrice: 159,
    description: 'Crispy golden fries vigorously shaken with our proprietary African bird’s eye peri-peri spice dust and lemon zest.',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.9,
    reviewCount: 340,
    preparationTime: '8-10 min',
    badge: 'Crowd Favorite'
  },
  {
    id: 'f3',
    name: 'Cheese Garlic Bread',
    category: 'French Fries',
    price: 149,
    originalPrice: 179,
    description: 'Thick toasted French baguette slabs rubbed with roasted garlic herb butter and crowned with overflowing melted mozzarella.',
    image: 'https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 167,
    preparationTime: '10 min',
    badge: 'Must Try'
  },
  {
    id: 'f4',
    name: 'Golden Loaded Volcano Fries',
    category: 'French Fries',
    price: 169,
    originalPrice: 199,
    description: 'Mountain of peri fries drenched in hot cheese sauce, chopped jalapeños, crispy onion bits, and superhero sauce swirl.',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.9,
    reviewCount: 220,
    preparationTime: '12 min',
    badge: 'Super Loaded'
  },

  // MOMOS
  {
    id: 'm1',
    name: 'Steamed Veg Hero Momos (8 Pcs)',
    category: 'Momos',
    price: 119,
    originalPrice: 149,
    description: 'Delicate hand-folded Tibetan dumplings filled with seasoned cabbage, carrots, scallions and ginger, paired with fiery red chili chutney.',
    image: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.8,
    reviewCount: 188,
    preparationTime: '12 min'
  },
  {
    id: 'm2',
    name: 'Kurkure Crispy Fried Momos (8 Pcs)',
    category: 'Momos',
    price: 149,
    originalPrice: 179,
    description: 'Dumplings coated in spiced crunchy cornflake batter, fried golden and dusted with chaat peri peri seasoning.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 2,
    rating: 4.9,
    reviewCount: 260,
    preparationTime: '14 min',
    badge: 'Super Crunchy'
  },

  // MOCKTAILS
  {
    id: 'mk1',
    name: 'Blue Lagoon Mocktail',
    category: 'Mocktails',
    price: 129,
    originalPrice: 159,
    description: 'Electric blue curacao syrup, sparkling citrus soda, crushed mint, fresh lime wedges, and a superhero luminescent rim.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.9,
    reviewCount: 145,
    preparationTime: '5 min',
    badge: 'Electric Chiller'
  },
  {
    id: 'mk2',
    name: 'Marvel Red Bull Watermelon Blast',
    category: 'Mocktails',
    price: 149,
    originalPrice: 179,
    description: 'Fresh crushed watermelon, cooling mint, sparkling fizz, and ruby pomegranate beads for an instant power boost.',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 110,
    preparationTime: '5 min'
  },

  // COLD COFFEE
  {
    id: 'cc1',
    name: 'Super Cold Coffee',
    category: 'Cold Coffee',
    price: 119,
    originalPrice: 149,
    description: 'Rich dark espresso blend churned with chilled creamy milk, chocolate drizzle, and topped with rich froth.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.9,
    reviewCount: 210,
    preparationTime: '6 min',
    badge: 'Energizer'
  },
  {
    id: 'cc2',
    name: 'Hazelnut Frappe Supreme',
    category: 'Cold Coffee',
    price: 149,
    originalPrice: 179,
    description: 'Double shot roast infused with roasted hazelnut syrup, whipped dairy cloud, cocoa nibs, and golden caramel swirl.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 135,
    preparationTime: '7 min'
  },

  // SHAKES
  {
    id: 'sh1',
    name: 'Chocolate Shake',
    category: 'Shakes',
    price: 149,
    originalPrice: 179,
    description: 'Decadent Dutch cocoa blended thick with vanilla ice cream, topped with chocolate curls and fudge syrup.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 175,
    preparationTime: '6 min'
  },
  {
    id: 'sh2',
    name: 'Oreo Overload Shake',
    category: 'Shakes',
    price: 169,
    originalPrice: 199,
    description: 'Crunchy crushed Oreo cookies whipped with thick whole milk, cream cheese swirl, chocolate wafers, and rich whip.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.9,
    reviewCount: 285,
    preparationTime: '7 min',
    badge: 'Legendary Shake'
  },
  {
    id: 'sh3',
    name: 'Golden Mango Marvel Shake',
    category: 'Shakes',
    price: 159,
    originalPrice: 189,
    description: 'Sun-ripened Alphonso pulp, creamy condensed milk swirl, roasted pistachios, and saffron essence.',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.8,
    reviewCount: 92,
    preparationTime: '6 min'
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Chocolate Brownie',
    category: 'Desserts',
    price: 129,
    originalPrice: 159,
    description: 'Warm, gooey fudgy dark chocolate walnut brownie served sizzling with a scoop of Madagascar vanilla bean gelato.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 4.9,
    reviewCount: 240,
    preparationTime: '5 min',
    badge: 'Sweet Finish'
  },
  {
    id: 'd2',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    price: 149,
    originalPrice: 189,
    description: 'Moist dark chocolate sponge cake with an explosive warm molten chocolate center that flows like liquid gold.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    spicyLevel: 0,
    rating: 5.0,
    reviewCount: 380,
    preparationTime: '6 min',
    badge: 'All-Time Hit'
  }
];

export const SUPERHERO_COMBOS: ComboItem[] = [
  {
    id: 'combo-iron',
    name: 'IRON CRUNCH COMBO',
    heroCodename: 'ARMORED TASTE PROTOCOL',
    tagline: 'High-Armor Crunch with Cool Refreshment',
    description: 'Golden Classic Burger + Crispy Salted Fries + Chilled Cold Drink (Coke / Thums Up 250ml). Built for unbeatable crunch & fuel.',
    price: 269,
    originalPrice: 347,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop',
    itemsIncluded: ['Golden Classic Burger', 'Classic French Fries', 'Chilled Cold Drink'],
    badge: 'Save ₹78',
    isVeg: true,
    colorTheme: 'red'
  },
  {
    id: 'combo-thunder',
    name: 'THUNDER STRIKE COMBO',
    heroCodename: 'GOD OF THUNDER FEAST',
    tagline: 'Electrifying Cheese & Citrus Lightning',
    description: 'Loaded Farm Fresh Pizza (Regular 8") + Golden Cheese Garlic Bread + Signature Blue Lagoon Mocktail. A thunderous feast for the senses.',
    price: 449,
    originalPrice: 577,
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=800&auto=format&fit=crop',
    itemsIncluded: ['Farm Fresh Pizza (8")', 'Cheese Garlic Bread (4 pcs)', 'Blue Lagoon Mocktail'],
    badge: 'Save ₹128',
    isVeg: true,
    colorTheme: 'gold'
  },
  {
    id: 'combo-golden',
    name: 'GOLDEN HERO COMBO',
    heroCodename: 'THE SIGNATURE AVENGERS TRAY',
    tagline: 'Our Legendary Signature Power Meal',
    description: 'The Golden Special Burger + Golden Seasoned Fries + Thick Gourmet Chocolate Shake. Pure indulgence fit for superheroes.',
    price: 369,
    originalPrice: 457,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
    itemsIncluded: ['Super Cheese Burger', 'Peri Peri Fries', 'Thick Chocolate Shake'],
    badge: 'Most Popular',
    isVeg: true,
    colorTheme: 'gold'
  },
  {
    id: 'combo-dark',
    name: 'DARK KNIGHT MEAL',
    heroCodename: 'MIDNIGHT CITADEL DUO',
    tagline: 'Double Cheddar Power with Spicy Edge',
    description: 'Double Trouble Burger stacked high with molten cheese, paired with African Peri-Peri Shaker Fries and special house garlic dip.',
    price: 299,
    originalPrice: 388,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    itemsIncluded: ['Double Trouble Burger', 'Peri Peri Fries', 'Garlic Mayo Dip'],
    badge: 'Save ₹89',
    isVeg: true,
    colorTheme: 'dark'
  },
  {
    id: 'combo-infinity',
    name: 'INFINITY SQUAD FEAST',
    heroCodename: 'THE ULTIMATE ALLIANCE',
    tagline: 'Feeds 3-4 Heroes. Master of all flavors.',
    description: '1x Golden Special Pizza (Medium 10") + 2x Classic Burgers + 1x Loaded Volcano Fries + 2x Cold Coffee or Shakes.',
    price: 799,
    originalPrice: 1049,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
    itemsIncluded: ['Golden Special Pizza (10")', '2x Golden Classic Burgers', '1x Loaded Volcano Fries', '2x Cold Coffee / Shakes'],
    badge: 'Squad Saver: Save ₹250',
    isVeg: true,
    colorTheme: 'red'
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'feat-1',
    title: 'SUPER FRESH INGREDIENTS',
    subtitle: '100% Farm-Fresh & Preservative-Free',
    description: 'From organic Agra tomatoes to freshly baked artisan brioche buns and pure dairy mozzarella. We never freeze our patties.',
    iconName: 'ShieldCheck',
    glowColor: '#F5B82E',
    metric: '100% Pure'
  },
  {
    id: 'feat-2',
    title: 'LEGENDARY TASTE',
    subtitle: 'Secret Superhero Spice Rubs',
    description: 'Crafted with master chef secret seasoning formulations, slow-simmered Napoli sauces, and artisanal flavor balance.',
    iconName: 'Flame',
    glowColor: '#E62429',
    metric: '4.9★ Rated'
  },
  {
    id: 'feat-3',
    title: 'POWERFUL FLAVOURS',
    subtitle: 'High Voltage In Every Single Bite',
    description: 'Whether you like mild buttery creamy alfredo or fiery ghost pepper spices, each recipe hits with atomic culinary punch.',
    iconName: 'Zap',
    glowColor: '#F5B82E',
    metric: '50+ Dishes'
  },
  {
    id: 'feat-4',
    title: 'AMAZING EXPERIENCE',
    subtitle: 'Cinematic Superhero Ambience in Agra',
    description: 'Immersive neon superhero decor, collectible comic memorabilia, pulsating beats, and unforgettable café hospitality.',
    iconName: 'Sparkles',
    glowColor: '#E62429',
    metric: 'Hero Vibes'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Golden Special Burger',
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop',
    description: 'Stack of toasted sesame brioche, double cheese molten lava, and herb spiced patty.'
  },
  {
    id: 'g2',
    title: 'Wood-Fired Farm Fresh Pizza',
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
    description: 'Stretched artisanal dough, crushed San Marzano tomatoes, and bubbling mozzarella.'
  },
  {
    id: 'g3',
    title: 'Electric Blue Lagoon Mocktail',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop',
    description: 'Luminescent blue citrus potion shaken with mint and sparkling soda fizz.'
  },
  {
    id: 'g4',
    title: 'Sizzling Chocolate Brownie',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1000&auto=format&fit=crop',
    description: 'Gooey warm walnut chocolate brownie crowned with vanilla bean ice cream.'
  },
  {
    id: 'g5',
    title: 'Crispy Peri Peri Loaded Fries',
    category: 'Burgers & Sides',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=1000&auto=format&fit=crop',
    description: 'Golden potato crisps drowned in cheese sauce and secret hero spice dust.'
  },
  {
    id: 'g6',
    title: 'Superhero Cafe Neon Ambience',
    category: 'Ambience',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    description: 'Our cinematic dark interior with glowing golden arcs, red comic lighting, and heroic booths.'
  },
  {
    id: 'g7',
    title: 'Steamed Himalayan Dumplings',
    category: 'Momos',
    image: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?q=80&w=1000&auto=format&fit=crop',
    description: 'Translucent steamed momos packed with aromatic vegetables and fiery dip.'
  },
  {
    id: 'g8',
    title: 'Decadent Thick Oreo Shake',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1000&auto=format&fit=crop',
    description: 'Thick whipped chocolate and cookie cream shake served in heroic retro glassware.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aarav Sharma',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '2 days ago',
    heroTitle: 'Agra Food Explorer',
    comment: 'Hands down the most creative and delicious café in Agra! The superhero theme is mindblowing—it feels like Tony Stark opened a restaurant here. The Double Trouble Burger and Peri Peri Fries were absolute perfection.',
    dishRecommended: 'Double Trouble Burger'
  },
  {
    id: 'r2',
    name: 'Priya Verma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '1 week ago',
    heroTitle: 'Verified Marvelite',
    comment: 'Visited after touring the Taj Mahal. The Golden Special Pizza with cheese burst crust blew us away! The staff is super polite and the superhero combos give incredible value. Don’t miss the Blue Lagoon Mocktail!',
    dishRecommended: 'Golden Special Pizza'
  },
  {
    id: 'r3',
    name: 'Rohan Malhotra',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '2 weeks ago',
    heroTitle: 'Agra College Foodie',
    comment: 'The Iron Crunch combo is our college squad’s go-to every Friday evening. Super crispy fries, burger bun is crazy soft, and the chocolate lava cake literally erupted on the plate. 10/10 experience!',
    dishRecommended: 'Iron Crunch Combo'
  },
  {
    id: 'r4',
    name: 'Ananya Gupta',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    date: '3 weeks ago',
    heroTitle: 'Family Diner',
    comment: 'We celebrated my son’s 10th birthday here and he was ecstatic with the superhero vibes! The team even played superhero theme songs when serving the food. Super clean and delicious!',
    dishRecommended: 'Oreo Overload Shake'
  }
];

export const FAQS = [
  {
    q: 'Where in Agra is The Golden Food located?',
    a: 'We are conveniently located on Fatehabad Road near Taj Nagri Phase-1, Agra, just 5-7 minutes drive from the Taj Mahal Eastern Gate corridor. Ample parking is available.'
  },
  {
    q: 'Can I order food directly to my home or hotel in Agra?',
    a: 'Yes! You can order directly via our fast WhatsApp ordering portal on this website or call us at 9090909090. We deliver hot & fresh across Agra within 30-40 minutes.'
  },
  {
    q: 'Is the food 100% vegetarian / Jain friendly?',
    a: 'We have a wide range of pure vegetarian delights, clearly marked on our menu with standard green indicators. Jain preparations (no onion, no garlic) are also happily prepared upon request.'
  },
  {
    q: 'Can we book tables or celebrate birthdays / party events?',
    a: 'Absolutely! We offer dedicated superhero themed booths and private party setups for birthdays, anniversaries, and squad gatherings. Call 9090909090 to reserve.'
  }
];
