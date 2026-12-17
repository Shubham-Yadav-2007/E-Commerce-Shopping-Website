const SMART_PRODUCTS = [
  {
    id: 'soundcore-basspods',
    brand: 'SoundCore',
    name: 'BassPods Wireless Earbuds with 40H Playback',
    category: 'Headphones',
    price: 1699,
    originalPrice: 2999,
    discount: '45% off',
    rating: 4.6,
    reviews: '34,102',
    stock: 'In Stock',
    description: 'Deep bass, quad-mic calling and IPX5 water resistance in a pocket-size case.',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    specs: [['Battery', '40 hours'], ['Warranty', '1 year'], ['Connectivity', 'Bluetooth 5.3'], ['Colour', 'Midnight black']]
  },
  {
    id: 'chronolux-fittrack',
    brand: 'ChronoLux',
    name: 'FitTrack Pro Smartwatch with AMOLED',
    category: 'Smartwatches',
    price: 3499,
    originalPrice: 5699,
    discount: '38% off',
    rating: 4.3,
    reviews: '15,690',
    stock: 'In Stock',
    description: '1.8 inch AMOLED screen, SpO2 and heart-rate tracking, 100+ sports modes, 7-day battery.',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Display', '1.8 inch AMOLED'], ['Battery', 'Up to 7 days'], ['Waterproof', '5 ATM'], ['Modes', '100+ sports']]
  },
  {
    id: 'voguel-denim',
    brand: 'Vogueline',
    name: 'Classic Blue Denim Jacket for Men',
    category: "Men's Fashion",
    price: 1749,
    originalPrice: 2499,
    discount: '30% off',
    rating: 4.2,
    reviews: '6,738',
    stock: 'In Stock',
    description: 'Timeless washed-denim jacket with a regular fit and sturdy brass buttons.',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Fit', 'Regular fit'], ['Material', '100% cotton'], ['Wash', 'Light blue'], ['Care', 'Machine wash']]
  },
  {
    id: 'stride-street-dress',
    brand: 'Stride',
    name: 'Everyday Midi Dress in Midnight Blue',
    category: "Women's Fashion",
    price: 1299,
    originalPrice: 2199,
    discount: '40% off',
    rating: 4.5,
    reviews: '9,204',
    stock: 'Low Stock',
    description: 'A relaxed silhouette cut in a fluid fabric for workdays, weekends and everything after.',
    image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Material', 'Viscose blend'], ['Fit', 'Relaxed'], ['Length', 'Midi'], ['Care', 'Gentle wash']]
  },
  {
    id: 'airflex-sneakers',
    brand: 'AirFlex',
    name: 'StreetRun Everyday Sneakers',
    category: 'Shoes',
    price: 2199,
    originalPrice: 3699,
    discount: '40% off',
    rating: 4.7,
    reviews: '12,332',
    stock: 'In Stock',
    description: 'Cushioned everyday sneakers with breathable mesh and a grippy rubber outsole.',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Upper', 'Breathable mesh'], ['Sole', 'Rubber'], ['Use', 'Daily wear'], ['Fit', 'True to size']]
  },
  {
    id: 'technova-airbook',
    brand: 'TechNova',
    name: 'AirBook 14 Laptop with 16GB RAM',
    category: 'Laptops',
    price: 54999,
    originalPrice: 65999,
    discount: '17% off',
    rating: 4.6,
    reviews: '3,841',
    stock: 'In Stock',
    description: 'A slim, quiet and powerful everyday laptop with a brilliant 14-inch display.',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/205316/pexels-photo-205316.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Display', '14 inch 2.8K'], ['Memory', '16GB RAM'], ['Storage', '512GB SSD'], ['Warranty', '1 year']]
  },
  {
    id: 'homelane-blender',
    brand: 'HomeLane',
    name: 'BlendPro 900W Mixer Grinder',
    category: 'Home Appliances',
    price: 2899,
    originalPrice: 4199,
    discount: '31% off',
    rating: 4.4,
    reviews: '5,112',
    stock: 'In Stock',
    description: 'Three stainless steel jars, overload protection and a powerful copper motor.',
    image: 'https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/4226896/pexels-photo-4226896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Power', '900 watts'], ['Jars', '3 stainless steel'], ['Motor', 'Copper'], ['Warranty', '2 years']]
  },
  {
    id: 'glowcraft-skin-set',
    brand: 'GlowCraft',
    name: 'Daily Glow Skincare Essentials Set',
    category: 'Beauty',
    price: 899,
    originalPrice: 1499,
    discount: '40% off',
    rating: 4.5,
    reviews: '8,902',
    stock: 'In Stock',
    description: 'A gentle daily routine with cleanser, serum and moisturizer for hydrated skin.',
    image: 'https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Set includes', '3 products'], ['Skin type', 'All skin types'], ['Finish', 'Hydrated glow'], ['Cruelty free', 'Yes']]
  },
  {
    id: 'pixelnova-5g-pro',
    brand: 'PixelNova',
    name: 'Nova 5G Pro Smartphone with 256GB Storage',
    category: 'Smartphones',
    price: 28999,
    originalPrice: 34999,
    discount: '17% off',
    rating: 4.6,
    reviews: '2,948',
    stock: 'In Stock',
    description: 'A vivid 120Hz display, studio-grade camera and all-day battery in a slim aluminium body.',
    image: 'https://images.pexels.com/photos/12876446/pexels-photo-12876446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/12876446/pexels-photo-12876446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/7438754/pexels-photo-7438754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Display', '6.7 inch 120Hz'], ['Storage', '256GB'], ['Camera', '50MP triple camera'], ['Battery', '5000mAh']]
  },
  {
    id: 'aurasound-studio-headphones',
    brand: 'AuraSound',
    name: 'Studio Max Noise-Cancelling Headphones',
    category: 'Headphones',
    price: 4299,
    originalPrice: 6999,
    discount: '39% off',
    rating: 4.8,
    reviews: '7,631',
    stock: 'In Stock',
    description: 'Rich, detailed sound with adaptive noise cancellation and a plush all-day fit.',
    image: 'https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/8038326/pexels-photo-8038326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Playback', '36 hours'], ['Noise control', 'Adaptive ANC'], ['Charging', 'USB-C fast charge'], ['Colour', 'Cloud white']]
  },
  {
    id: 'brewcraft-espresso-maker',
    brand: 'BrewCraft',
    name: 'Barista Compact Espresso Machine',
    category: 'Home Appliances',
    price: 7499,
    originalPrice: 9999,
    discount: '25% off',
    rating: 4.4,
    reviews: '1,286',
    stock: 'Low Stock',
    description: 'Cafe-style espresso, silky steam and a compact footprint made for slow mornings.',
    image: 'https://images.pexels.com/photos/6032787/pexels-photo-6032787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/6032787/pexels-photo-6032787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/12273081/pexels-photo-12273081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Pressure', '15 bar'], ['Water tank', '1.2 litres'], ['Milk system', 'Steam wand'], ['Finish', 'Stainless steel']]
  },
  {
    id: 'sunline-frame-sunglasses',
    brand: 'Sunline',
    name: 'Dune Square Polarised Sunglasses',
    category: 'Accessories',
    price: 999,
    originalPrice: 1799,
    discount: '44% off',
    rating: 4.3,
    reviews: '4,506',
    stock: 'In Stock',
    description: 'A polished square frame with UV400 polarised lenses and a lightweight everyday feel.',
    image: 'https://images.pexels.com/photos/34486177/pexels-photo-34486177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/34486177/pexels-photo-34486177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/9098996/pexels-photo-9098996.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Lens', 'UV400 polarised'], ['Frame', 'Acetate blend'], ['Fit', 'Medium'], ['Includes', 'Protective case']]
  },
  {
    id: 'technova-tabpro',
    brand: 'TechNova',
    name: 'TabPro 11 Tablet with Keyboard Cover',
    category: 'Tablets',
    price: 21999,
    originalPrice: 27999,
    discount: '21% off',
    rating: 4.5,
    reviews: '1,972',
    stock: 'In Stock',
    description: 'A bright 11-inch tablet for streaming, notes and creative work with a detachable keyboard.',
    image: 'https://images.pexels.com/photos/22668044/pexels-photo-22668044.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/22668044/pexels-photo-22668044.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/19034542/pexels-photo-19034542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Display', '11 inch 2K'], ['Storage', '128GB'], ['Includes', 'Keyboard cover'], ['Battery', '12 hours']]
  },
  {
    id: 'soundcore-mini-beat',
    brand: 'SoundCore',
    name: 'MiniBeat Portable Bluetooth Speaker',
    category: 'Speakers',
    price: 1299,
    originalPrice: 2199,
    discount: '41% off',
    rating: 4.4,
    reviews: '5,227',
    stock: 'In Stock',
    description: 'Pocket-sized sound with a rich low end, splash resistance and 12 hours of playtime.',
    image: 'https://images.pexels.com/photos/13650608/pexels-photo-13650608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/13650608/pexels-photo-13650608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/374114/pexels-photo-374114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Playback', '12 hours'], ['Bluetooth', '5.2'], ['Water resistance', 'IPX6'], ['Weight', '380 grams']]
  },
  {
    id: 'pixelnova-powerdock',
    brand: 'PixelNova',
    name: 'PowerDock 20,000mAh Fast-Charge Bank',
    category: 'Accessories',
    price: 1499,
    originalPrice: 2499,
    discount: '40% off',
    rating: 4.5,
    reviews: '3,418',
    stock: 'In Stock',
    description: 'Reliable fast charging for phones, tablets and travel days with dual USB-C ports.',
    image: 'https://images.pexels.com/photos/7438754/pexels-photo-7438754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/7438754/pexels-photo-7438754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/5208774/pexels-photo-5208774.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Capacity', '20,000mAh'], ['Output', '22.5W fast charge'], ['Ports', '2 USB-C'], ['Warranty', '1 year']]
  },
  {
    id: 'timecraft-lumen-watch',
    brand: 'TimeCraft',
    name: 'Lumen Classic Steel Watch',
    category: 'Smartwatches',
    price: 2499,
    originalPrice: 3999,
    discount: '38% off',
    rating: 4.2,
    reviews: '1,486',
    stock: 'In Stock',
    description: 'A polished everyday watch with a clean dial, dependable quartz movement and steel strap.',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Movement', 'Quartz'], ['Strap', 'Stainless steel'], ['Water resistance', '3 ATM'], ['Dial', '40mm']]
  },
  {
    id: 'vogueline-knit-coord',
    brand: 'Vogueline',
    name: 'Soft Knit Co-ord Set in Oatmeal',
    category: "Women's Fashion",
    price: 1899,
    originalPrice: 3299,
    discount: '42% off',
    rating: 4.6,
    reviews: '4,906',
    stock: 'In Stock',
    description: 'A soft-touch knit co-ord with a relaxed fit that feels as good as it looks.',
    image: 'https://images.pexels.com/photos/31278552/pexels-photo-31278552.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/31278552/pexels-photo-31278552.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/29307039/pexels-photo-29307039.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Material', 'Acrylic knit'], ['Fit', 'Relaxed'], ['Set', 'Top and trousers'], ['Care', 'Gentle wash']]
  },
  {
    id: 'stride-utility-overshirt',
    brand: 'Stride',
    name: 'Utility Overshirt in Forest Green',
    category: "Men's Fashion",
    price: 1599,
    originalPrice: 2699,
    discount: '41% off',
    rating: 4.3,
    reviews: '2,214',
    stock: 'Low Stock',
    description: 'A structured cotton overshirt with roomy pockets for easy layering through the season.',
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Material', 'Cotton twill'], ['Fit', 'Relaxed'], ['Pockets', '4 utility pockets'], ['Care', 'Machine wash']]
  },
  {
    id: 'airflex-city-loafers',
    brand: 'AirFlex',
    name: 'CityWalk Leather Loafers',
    category: 'Shoes',
    price: 2799,
    originalPrice: 4499,
    discount: '38% off',
    rating: 4.5,
    reviews: '3,052',
    stock: 'In Stock',
    description: 'Polished loafers with a cushioned footbed for comfortable commutes and long days.',
    image: 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Upper', 'Faux leather'], ['Sole', 'Flexible rubber'], ['Insole', 'Cushioned'], ['Fit', 'Regular']]
  },
  {
    id: 'homelane-airfryer',
    brand: 'HomeLane',
    name: 'CrispAir Digital Air Fryer 5L',
    category: 'Home Appliances',
    price: 3999,
    originalPrice: 5999,
    discount: '33% off',
    rating: 4.6,
    reviews: '6,104',
    stock: 'In Stock',
    description: 'Crispy favourites with less oil, simple presets and a generous family-sized basket.',
    image: 'https://images.pexels.com/photos/5237903/pexels-photo-5237903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/5237903/pexels-photo-5237903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/35285814/pexels-photo-35285814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Capacity', '5 litres'], ['Presets', '8 presets'], ['Control', 'Digital touch'], ['Warranty', '2 years']]
  },
  {
    id: 'glowcraft-airbrush-dryer',
    brand: 'GlowCraft',
    name: 'AirBrush Ionic Hair Dryer',
    category: 'Beauty',
    price: 2299,
    originalPrice: 3499,
    discount: '34% off',
    rating: 4.4,
    reviews: '2,780',
    stock: 'In Stock',
    description: 'Fast drying with ionic technology, three heat settings and a smoothing concentrator.',
    image: 'https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Power', '1800 watts'], ['Heat', '3 settings'], ['Technology', 'Ionic'], ['Includes', 'Concentrator nozzle']]
  },
  {
    id: 'purehome-reed-diffuser',
    brand: 'PureHome',
    name: 'Calm Cedar Reed Diffuser Set',
    category: 'Home Appliances',
    price: 699,
    originalPrice: 999,
    discount: '30% off',
    rating: 4.5,
    reviews: '1,998',
    stock: 'In Stock',
    description: 'A warm cedar and amber fragrance with natural reeds for a calm, welcoming room.',
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Fragrance', 'Cedar & amber'], ['Volume', '100ml'], ['Lasts', 'Up to 8 weeks'], ['Includes', '6 natural reeds']]
  },
  {
    id: 'trailpack-daypack',
    brand: 'TrailPack',
    name: 'Everyday Commuter Daypack 20L',
    category: 'Accessories',
    price: 1799,
    originalPrice: 2999,
    discount: '40% off',
    rating: 4.7,
    reviews: '4,621',
    stock: 'In Stock',
    description: 'A lightweight water-resistant daypack with a padded laptop sleeve and smart pockets.',
    image: 'https://images.pexels.com/photos/196659/pexels-photo-196659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/196659/pexels-photo-196659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/4267775/pexels-photo-4267775.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Capacity', '20 litres'], ['Material', 'Water-resistant nylon'], ['Laptop sleeve', 'Up to 15 inch'], ['Weight', '620 grams']]
  },
  {
    id: 'moveform-yoga-mat',
    brand: 'MoveForm',
    name: 'BalanceGrip Everyday Yoga Mat',
    category: 'Accessories',
    price: 1099,
    originalPrice: 1699,
    discount: '35% off',
    rating: 4.6,
    reviews: '2,349',
    stock: 'In Stock',
    description: 'A soft, supportive mat with a reliable grip for stretching, yoga and home workouts.',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Length', '183cm'], ['Thickness', '6mm'], ['Surface', 'Non-slip'], ['Includes', 'Carry strap']]
  },
  {
    id: 'technova-pocket-camera',
    brand: 'TechNova',
    name: 'PocketShot 4K Compact Camera',
    category: 'Electronics',
    price: 11999,
    originalPrice: 15999,
    discount: '25% off',
    rating: 4.3,
    reviews: '842',
    stock: 'Low Stock',
    description: 'A pocket-ready camera for crisp travel videos, everyday memories and quick sharing.',
    image: 'https://images.pexels.com/photos/196659/pexels-photo-196659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/196659/pexels-photo-196659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/4267775/pexels-photo-4267775.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Video', '4K 30fps'], ['Sensor', '24MP'], ['Stabilisation', 'Electronic'], ['Includes', '32GB card']]
  },
  {
    id: 'technova-smart-hub',
    brand: 'TechNova',
    name: 'SmartHub 4K Streaming Media Box',
    category: 'Electronics',
    price: 3299,
    originalPrice: 4999,
    discount: '34% off',
    rating: 4.5,
    reviews: '2,106',
    stock: 'In Stock',
    description: 'Bring streaming, music and smart home controls together with smooth 4K playback.',
    image: 'https://images.pexels.com/photos/20665776/pexels-photo-20665776.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/20665776/pexels-photo-20665776.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/6370366/pexels-photo-6370366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Resolution', '4K HDR'], ['Storage', '32GB'], ['Connectivity', 'Wi-Fi 6'], ['Includes', 'Voice remote']]
  },
  {
    id: 'pixelnova-chargekit',
    brand: 'PixelNova',
    name: 'ChargeKit 65W GaN Travel Charger',
    category: 'Smartphones',
    price: 1799,
    originalPrice: 2999,
    discount: '40% off',
    rating: 4.7,
    reviews: '3,806',
    stock: 'In Stock',
    description: 'One compact charger for your phone, tablet and laptop with smart power delivery.',
    image: 'https://images.pexels.com/photos/6370366/pexels-photo-6370366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/6370366/pexels-photo-6370366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/21854466/pexels-photo-21854466.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Power', '65 watts'], ['Ports', '2 USB-C + USB-A'], ['Technology', 'GaN fast charge'], ['Includes', 'Travel pouch']]
  },
  {
    id: 'soundcore-mechanical-keys',
    brand: 'SoundCore',
    name: 'TypeFlow Wireless Mechanical Keyboard',
    category: 'Electronics',
    price: 2499,
    originalPrice: 3999,
    discount: '38% off',
    rating: 4.6,
    reviews: '1,754',
    stock: 'In Stock',
    description: 'Low-profile mechanical keys, warm backlighting and a clean wireless desk setup.',
    image: 'https://images.pexels.com/photos/19034542/pexels-photo-19034542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/19034542/pexels-photo-19034542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/4523060/pexels-photo-4523060.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Layout', '75% compact'], ['Switches', 'Tactile mechanical'], ['Battery', '60 hours'], ['Connectivity', 'Bluetooth 5.2']]
  },
  {
    id: 'vogueline-leather-tote',
    brand: 'Vogueline',
    name: 'Luna Structured Leather Tote',
    category: "Women's Fashion",
    price: 2199,
    originalPrice: 3499,
    discount: '37% off',
    rating: 4.5,
    reviews: '3,218',
    stock: 'In Stock',
    description: 'A structured everyday tote with a roomy interior, zip closure and polished hardware.',
    image: 'https://images.pexels.com/photos/37114398/pexels-photo-37114398.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/37114398/pexels-photo-37114398.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/9327162/pexels-photo-9327162.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Material', 'Vegan leather'], ['Closure', 'Zip top'], ['Pockets', '3 interior'], ['Carry', 'Shoulder straps']]
  },
  {
    id: 'stride-canvas-crossbody',
    brand: 'Stride',
    name: 'Daily Canvas Crossbody Bag',
    category: 'Accessories',
    price: 899,
    originalPrice: 1499,
    discount: '40% off',
    rating: 4.4,
    reviews: '2,607',
    stock: 'In Stock',
    description: 'A lightweight crossbody with an adjustable strap for phones, keys and daily essentials.',
    image: 'https://images.pexels.com/photos/8335273/pexels-photo-8335273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/8335273/pexels-photo-8335273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/35989688/pexels-photo-35989688.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Material', 'Cotton canvas'], ['Strap', 'Adjustable'], ['Closure', 'Magnetic flap'], ['Use', 'Everyday carry']]
  },
  {
    id: 'airflex-sunwalk-sandals',
    brand: 'AirFlex',
    name: 'SunWalk Comfort Strap Sandals',
    category: 'Shoes',
    price: 1199,
    originalPrice: 1999,
    discount: '40% off',
    rating: 4.5,
    reviews: '1,842',
    stock: 'In Stock',
    description: 'Easy slip-on sandals with soft straps and a cushioned footbed for warm-weather days.',
    image: 'https://images.pexels.com/photos/17938771/pexels-photo-17938771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/17938771/pexels-photo-17938771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Upper', 'Soft synthetic'], ['Sole', 'EVA cushion'], ['Fastening', 'Adjustable strap'], ['Use', 'Daily wear']]
  },
  {
    id: 'homelane-electric-kettle',
    brand: 'HomeLane',
    name: 'BoilEase Stainless Steel Electric Kettle',
    category: 'Home Appliances',
    price: 1499,
    originalPrice: 2299,
    discount: '35% off',
    rating: 4.6,
    reviews: '4,392',
    stock: 'In Stock',
    description: 'Fast boiling with a cool-touch handle, auto shut-off and a generous 1.7 litre capacity.',
    image: 'https://images.pexels.com/photos/35378708/pexels-photo-35378708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/35378708/pexels-photo-35378708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/39338456/pexels-photo-39338456.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Capacity', '1.7 litres'], ['Power', '1500 watts'], ['Body', 'Stainless steel'], ['Safety', 'Auto shut-off']]
  },
  {
    id: 'purehome-cordless-vacuum',
    brand: 'PureHome',
    name: 'CleanSweep Cordless Stick Vacuum',
    category: 'Home Appliances',
    price: 6999,
    originalPrice: 9999,
    discount: '30% off',
    rating: 4.4,
    reviews: '1,106',
    stock: 'Low Stock',
    description: 'A slim cordless vacuum with a bright floor light and easy switch between floors and furniture.',
    image: 'https://images.pexels.com/photos/7641394/pexels-photo-7641394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/7641394/pexels-photo-7641394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Runtime', '45 minutes'], ['Modes', '3 power modes'], ['Bin', '0.6 litres'], ['Includes', 'Crevice tool']]
  },
  {
    id: 'glowcraft-perfume-duo',
    brand: 'GlowCraft',
    name: 'Soft Amber Eau de Parfum Duo',
    category: 'Beauty',
    price: 1599,
    originalPrice: 2499,
    discount: '36% off',
    rating: 4.7,
    reviews: '2,115',
    stock: 'In Stock',
    description: 'Warm amber, soft woods and a gentle floral finish in two easy-to-layer scents.',
    image: 'https://images.pexels.com/photos/4889723/pexels-photo-4889723.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/4889723/pexels-photo-4889723.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/6357475/pexels-photo-6357475.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Set includes', '2 x 30ml'], ['Finish', 'Warm amber'], ['Wear', 'Day to evening'], ['Cruelty free', 'Yes']]
  },
  {
    id: 'glowcraft-color-edit',
    brand: 'GlowCraft',
    name: 'Everyday Color Edit Makeup Kit',
    category: 'Beauty',
    price: 1299,
    originalPrice: 1999,
    discount: '35% off',
    rating: 4.5,
    reviews: '3,784',
    stock: 'In Stock',
    description: 'A wearable palette with lip, cheek and eye essentials for quick everyday looks.',
    image: 'https://images.pexels.com/photos/11924085/pexels-photo-11924085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://images.pexels.com/photos/11924085/pexels-photo-11924085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'https://images.pexels.com/photos/34073270/pexels-photo-34073270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    specs: [['Includes', '7 essentials'], ['Finish', 'Natural glow'], ['Skin type', 'All skin types'], ['Cruelty free', 'Yes']]
  }
];

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}

function stars(rating) {
  const filled = Math.round(rating);
  return `${'★'.repeat(filled)}${'☆'.repeat(5 - filled)}`;
}

function productCard(product) {
  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge ${product.stock === 'Low Stock' ? '' : 'green'}">${product.stock}</span>
        <button class="wishlist" type="button" aria-label="Save ${product.name}" data-wishlist="${product.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 8.9c0 5.3-8.8 10.1-8.8 10.1S3.2 14.2 3.2 8.9A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.5Z"/></svg></button>
      </div>
      <div class="product-body">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="rating"><strong>${stars(product.rating)}</strong><span>${product.rating} · ${product.reviews} reviews</span></div>
        <div class="price-row"><strong class="sale-price">${formatPrice(product.price)}</strong><span class="old-price">${formatPrice(product.originalPrice)}</span><span class="discount">${product.discount}</span></div>
        <div class="product-actions"><button class="btn btn-light add-to-cart" type="button" data-product-id="${product.id}">Add to Cart</button><a class="btn btn-primary" href="product-details.html?id=${encodeURIComponent(product.id)}">View Details</a></div>
      </div>
    </article>`;
}

function renderProductCards(container, products) {
  if (!container) return;
  container.innerHTML = products.length ? products.map(productCard).join('') : '<div class="no-results">No products match those filters. Try a different search or category.</div>';
}

function hydrateProductDetail() {
  const detail = document.querySelector('[data-detail-page]');
  if (!detail) return;
  const id = new URLSearchParams(window.location.search).get('id') || SMART_PRODUCTS[0].id;
  const product = SMART_PRODUCTS.find((item) => item.id === id) || SMART_PRODUCTS[0];
  detail.querySelector('[data-detail-image]').src = product.image;
  detail.querySelector('[data-detail-image]').alt = product.name;
  detail.querySelector('[data-detail-brand]').textContent = product.brand;
  detail.querySelector('[data-detail-name]').textContent = product.name;
  detail.querySelector('[data-detail-description]').textContent = product.description;
  detail.querySelector('[data-detail-rating]').innerHTML = `<strong>${stars(product.rating)}</strong><span>${product.rating} · ${product.reviews} reviews</span>`;
  detail.querySelector('[data-detail-price]').textContent = formatPrice(product.price);
  detail.querySelector('[data-detail-original]').textContent = formatPrice(product.originalPrice);
  detail.querySelector('[data-detail-discount]').textContent = product.discount;
  detail.querySelector('[data-detail-stock]').textContent = product.stock === 'In Stock' ? 'In stock and ready to ship' : 'Selling fast — only a few left';
  detail.querySelector('[data-detail-specs]').innerHTML = product.specs.map(([label, value]) => `<div class="spec"><span>${label}</span><strong>${value}</strong></div>`).join('');
  detail.querySelectorAll('[data-detail-thumb]').forEach((thumb, index) => {
    const image = product.gallery[index] || product.image;
    thumb.querySelector('img').src = image;
    thumb.addEventListener('click', () => {
      detail.querySelector('[data-detail-image]').src = image;
      detail.querySelectorAll('[data-detail-thumb]').forEach((item) => item.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
  const addToCartButton = detail.querySelector('[data-detail-add]');
  addToCartButton.dataset.productId = product.id;
  addToCartButton.addEventListener('click', () => {
    window.SmartCart.add(product.id, Number(detail.querySelector('[data-detail-quantity]').value) || 1);
  });
  detail.querySelector('[data-detail-buy]').addEventListener('click', () => {
    window.SmartCart.add(product.id, Number(detail.querySelector('[data-detail-quantity]').value) || 1);
    window.location.href = 'cart.html';
  });
}

function initCatalog() {
  const grid = document.querySelector('[data-catalog-grid]');
  if (!grid) return;
  let filtered = [...SMART_PRODUCTS];
  const searchInput = document.querySelector('[data-catalog-search]');
  const sortSelect = document.querySelector('[data-sort]');
  const resultCount = document.querySelector('[data-result-count]');
  const update = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const selectedCategories = [...document.querySelectorAll('[data-category-filter]:checked')].map((input) => input.value);
    const selectedBrands = [...document.querySelectorAll('[data-brand-filter]:checked')].map((input) => input.value);
    const selectedRating = Number(document.querySelector('[data-rating-filter]:checked')?.value || 0);
    const min = Number(document.querySelector('[data-min-price]')?.value || 0);
    const max = Number(document.querySelector('[data-max-price]')?.value || 0);
    filtered = SMART_PRODUCTS.filter((product) => {
      const matchesSearch = !query || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query);
      const matchesCategory = !selectedCategories.length || selectedCategories.includes(product.category);
      const matchesBrand = !selectedBrands.length || selectedBrands.includes(product.brand);
      const matchesRating = !selectedRating || product.rating >= selectedRating;
      const matchesMin = !min || product.price >= min;
      const matchesMax = !max || product.price <= max;
      return matchesSearch && matchesCategory && matchesBrand && matchesRating && matchesMin && matchesMax;
    });
    if (sortSelect?.value === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortSelect?.value === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortSelect?.value === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    renderProductCards(grid, filtered);
    if (resultCount) resultCount.textContent = `${filtered.length} products found`;
  };
  [searchInput, sortSelect, ...document.querySelectorAll('[data-category-filter], [data-brand-filter], [data-rating-filter], [data-min-price], [data-max-price]')].forEach((field) => field?.addEventListener('input', update));
  update();
}

window.SmartProducts = { products: SMART_PRODUCTS, formatPrice, renderProductCards };
document.addEventListener('DOMContentLoaded', () => {
  const featuredContainer = document.querySelector('[data-featured-products]');
  renderProductCards(featuredContainer, SMART_PRODUCTS.slice(0, document.querySelector('[data-detail-page]') ? 4 : 8));
  hydrateProductDetail();
  initCatalog();
});
