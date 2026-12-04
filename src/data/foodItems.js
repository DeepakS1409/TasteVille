export const FOOD_CATEGORIES = [
  "Veg Starters",
  "Non-Veg Starters",
  "Rice and Biryani",
  "Main Course",
  "Meal Boxes",
  "Combos",
  "Desserts",
  "Beverages",
];

export const foodItems = [
  {
    id: "veg-paneer-tikka",
    name: "Smoked Paneer Tikka",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    category: "Veg Starters",
    isVeg: true,
    isBestseller: true,
    popularity: 96,
    shortDescription:
      "Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chilli, and roasted kasuri methi.",
    preparation: "Dry",
    pieces: "6 pieces",
    ingredients: [
      "Malai Paneer",
      "Hung Curd",
      "Kashmiri Red Chilli",
      "Kasuri Methi",
      "Carom Seeds",
    ],
    price: 260,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Fresh house-set malai paneer cubes are marinated overnight in spiced hung curd, mustard oil, and roasted gram flour, then skewered with bell peppers and red onions over glowing charcoal.",
      servingSize: "280g (Serves 2)",
      spiceLevel: "Medium",
      cuisine: "North Indian / Mughlai",
      cookingMethod: "Charcoal Clay Tandoor",
      origin: "Punjab & Old Delhi",
      famousRegion: "Amritsar, Delhi NCR & Chandigarh",
      servingSuggestions:
        "Pair with mint-coriander chutney, pickled laccha onions, and a squeeze of fresh lime.",
      allergens: ["Dairy", "Mustard"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 20 },
      ],
      addOns: [
        { id: "mint-dip", name: "Mint Dip", price: 20 },
        { id: "extra-cheese", name: "Extra Cheese", price: 35 },
        { id: "extra-paneer", name: "Extra Paneer Pieces (2 pcs)", price: 50 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "veg-crispy-corn",
    name: "Crispy Chilli Baby Corn",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    category: "Veg Starters",
    isVeg: true,
    isBestseller: false,
    popularity: 82,
    shortDescription:
      "Golden-fried baby corn tossed with crushed black pepper, spring onions, and toasted garlic.",
    preparation: "Dry",
    pieces: "12 pieces",
    ingredients: [
      "Tender Baby Corn",
      "Burnt Garlic",
      "Spring Onion Greens",
      "Crushed Black Pepper",
      "Soy Glaze",
    ],
    price: 210,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Crisp batter-coated baby corn batons wok-tossed over high flame with aromatic burnt garlic, diced capsicum, and a light soy-pepper reduction.",
      servingSize: "240g (Serves 2)",
      spiceLevel: "Medium",
      cuisine: "Indo-Chinese",
      cookingMethod: "High-Flame Wok Tossed",
      origin: "Kolkata Tangra",
      famousRegion: "Kolkata, Mumbai & Bengaluru",
      servingSuggestions:
        "Best enjoyed hot as a starter alongside sweet chilli garlic dip.",
      allergens: ["Soy", "Gluten"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [{ label: "Regular", price: 0 }],
      addOns: [
        { id: "schezwan-dip", name: "Schezwan Dip", price: 20 },
        { id: "roasted-cashews", name: "Toasted Cashews", price: 30 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "veg-hara-bhara-kebab",
    name: "Hara Bhara Kebab",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    category: "Veg Starters",
    isVeg: true,
    isBestseller: false,
    popularity: 78,
    shortDescription:
      "Pan-seared spinach, green pea, and potato medallions crowned with roasted cashew halves.",
    preparation: "Dry",
    pieces: "6 pieces",
    ingredients: [
      "Baby Spinach",
      "Green Peas",
      "Roasted Cashew",
      "Chaat Masala",
      "Ginger",
    ],
    price: 220,
    customizable: false,
    moreInfo: {
      detailedDescription:
        "Nutrient-rich medallions crafted from blanched spinach, sweet green peas, and mashed potatoes, lightly spiced with cardamom and pan-seared in clarified butter.",
      servingSize: "220g (Serves 2)",
      spiceLevel: "Mild",
      cuisine: "North Indian",
      cookingMethod: "Ghee Tawa Seared",
      origin: "Awadhi Royal Kitchens",
      famousRegion: "Lucknow & Delhi",
      servingSuggestions:
        "Serve with tamarind-date chutney and crisp mint yogurt dip.",
      allergens: ["Tree Nuts (Cashew)", "Dairy"],
    },
    customization: null,
  },
  {
    id: "nonveg-chicken-tikka",
    name: "Chicken Tikka",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg Starters",
    isVeg: false,
    isBestseller: true,
    popularity: 99,
    shortDescription:
      "Succulent boneless chicken thighs marinated in spiced yogurt and roasted in a clay tandoor.",
    preparation: "Dry",
    pieces: "6 pieces",
    ingredients: [
      "Boneless Chicken Thigh",
      "Hung Curd",
      "Kashmiri Chilli",
      "Garam Masala",
      "Smoked Ghee",
    ],
    price: 310,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Tender boneless chicken morsels double-marinated in lemon juice, ginger-garlic paste, and spiced hung yogurt, then char-roasted over live coals until smoky and juicy.",
      servingSize: "300g (Serves 2)",
      spiceLevel: "Medium",
      cuisine: "North Indian / Tandoori",
      cookingMethod: "Clay Tandoor Charcoal Roast",
      origin: "Punjab",
      famousRegion: "Delhi, Amritsar & Lahore",
      servingSuggestions:
        "Enjoy with fresh mint chutney, buttered roomali roti, and lemon-drenched onion rings.",
      allergens: ["Dairy"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 25 },
      ],
      addOns: [
        { id: "mint-dip", name: "Mint Dip", price: 20 },
        { id: "extra-cheese", name: "Extra Cheese", price: 35 },
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "nonveg-pepper-chicken",
    name: "Chettinad Pepper Chicken",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    category: "Non-Veg Starters",
    isVeg: false,
    isBestseller: true,
    popularity: 91,
    shortDescription:
      "Fiery South Indian chicken roast tempered with Tellicherry black pepper, curry leaves, and shallots.",
    preparation: "Semi-Gravy",
    pieces: "8 pieces",
    ingredients: [
      "Tellicherry Black Pepper",
      "Curry Leaves",
      "Madras Shallots",
      "Fennel Seeds",
      "Cold-Pressed Sesame Oil",
    ],
    price: 325,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Slow-roasted chicken tossed in a freshly stone-ground masala of black peppercorns, fennel, star anise, and caramelized shallots.",
      servingSize: "310g (Serves 2)",
      spiceLevel: "Hot",
      cuisine: "South Indian / Chettinad",
      cookingMethod: "Slow Iron-Skillet Roast",
      origin: "Karaikudi, Tamil Nadu",
      famousRegion: "Chettinad & Chennai",
      servingSuggestions:
        "Pairs wonderfully with flaky Malabar parotta or steamed kal dosa.",
      allergens: ["Sesame"],
    },
    customization: {
      spiceLevels: ["Medium", "Hot"],
      preparations: [{ label: "Regular", price: 0 }],
      addOns: [
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
        { id: "malabar-parotta", name: "Flaky Parotta (1 pc)", price: 40 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "biryani-hyderabadi-chicken",
    name: "Hyderabadi Chicken Dum Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    category: "Rice and Biryani",
    isVeg: false,
    isBestseller: true,
    popularity: 98,
    shortDescription:
      "Long-grain aged basmati layered with saffron, caramelized birista, and tender spiced chicken.",
    preparation: "Semi-Gravy",
    pieces: "1 full handi (3 chicken pcs)",
    ingredients: [
      "Aged Basmati Rice",
      "Kashmiri Saffron",
      "Crispy Birista",
      "Mint & Rose Water",
      "Desi Ghee",
    ],
    price: 360,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Authentic kacchi-style dum biryani slow-sealed in a heavy handi so the aromatic basmati absorbs every drop of saffron-infused chicken yakhni.",
      servingSize: "550g (Serves 1-2)",
      spiceLevel: "Medium",
      cuisine: "Hyderabadi / Nizami",
      cookingMethod: "Sealed Clay Handi Dum",
      origin: "Hyderabad",
      famousRegion: "Telangana & Deccan",
      servingSuggestions:
        "Serve with chilled burhani raita and roasted peanut mirchi ka salan.",
      allergens: ["Dairy"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 20 },
      ],
      addOns: [
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
        { id: "boiled-egg", name: "Masala Boiled Egg", price: 25 },
        { id: "extra-raita", name: "Burhani Raita", price: 30 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "biryani-subz-zafrani",
    name: "Subz Zafrani Dum Biryani",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    category: "Rice and Biryani",
    isVeg: true,
    isBestseller: false,
    popularity: 85,
    shortDescription:
      "Fragrant saffron basmati slow-cooked with seasonal vegetables, paneer, and toasted almonds.",
    preparation: "Dry",
    pieces: "1 full handi (500g)",
    ingredients: [
      "Saffron Basmati",
      "Malai Paneer",
      "Kewra Water",
      "Toasted Almonds",
      "Whole Garam Masala",
    ],
    price: 295,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Seasonal garden vegetables and golden-fried paneer cubes layered between fluffy saffron-kissed basmati rice and sealed on low embers.",
      servingSize: "500g (Serves 1-2)",
      spiceLevel: "Mild",
      cuisine: "Awadhi",
      cookingMethod: "Slow Dum Pukht",
      origin: "Lucknow",
      famousRegion: "Uttar Pradesh & North India",
      servingSuggestions:
        "Accompany with cucumber mint raita and crispy papad.",
      allergens: ["Dairy", "Tree Nuts (Almond)"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [{ label: "Regular", price: 0 }],
      addOns: [
        { id: "extra-raita", name: "Cucumber Raita", price: 25 },
        { id: "extra-paneer", name: "Extra Paneer Cubes", price: 45 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "main-butter-chicken",
    name: "Old Delhi Butter Chicken",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    category: "Main Course",
    isVeg: false,
    isBestseller: true,
    popularity: 97,
    shortDescription:
      "Charred chicken tikka simmered in a velvety heirloom tomato, butter, and fenugreek makhani gravy.",
    preparation: "Gravy",
    pieces: "8 boneless pieces",
    ingredients: [
      "Tandoori Chicken",
      "Heirloom Tomatoes",
      "White Butter",
      "Kasuri Methi",
      "Fresh Cream",
    ],
    price: 345,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Smoky tandoor-roasted chicken folded into a silky, slow-simmered tomato-butter reduction finished with crushed fenugreek leaves and a swirl of cream.",
      servingSize: "400g (Serves 2)",
      spiceLevel: "Mild",
      cuisine: "North Indian",
      cookingMethod: "Tandoor + Slow Copper-Pot Simmer",
      origin: "Daryaganj, Old Delhi",
      famousRegion: "Delhi NCR & Worldwide",
      servingSuggestions:
        "Best mopped up with garlic naan or steamed jeera basmati rice.",
      allergens: ["Dairy", "Tree Nuts (Cashew)"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 25 },
      ],
      addOns: [
        { id: "garlic-naan", name: "Butter Garlic Naan", price: 55 },
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
        { id: "extra-cheese", name: "Extra Cream & Butter", price: 30 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "main-dal-makhani",
    name: "24-Hour Dal Makhani",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    category: "Main Course",
    isVeg: true,
    isBestseller: true,
    popularity: 93,
    shortDescription:
      "Whole black urad lentils simmered overnight over charcoal with tomato puree and cultured butter.",
    preparation: "Gravy",
    pieces: "1 bowl (380g)",
    ingredients: [
      "Whole Black Urad",
      "Cultured Butter",
      "Tomato Puree",
      "Ginger Juliennes",
      "Heavy Cream",
    ],
    price: 275,
    customizable: false,
    moreInfo: {
      detailedDescription:
        "Black urad lentils are gently simmered for 24 hours on dying charcoal embers until creamy, enriched with farm butter and aromatic ginger.",
      servingSize: "380g (Serves 2)",
      spiceLevel: "Mild",
      cuisine: "Punjabi",
      cookingMethod: "24-Hour Charcoal Simmer",
      origin: "Punjab",
      famousRegion: "Delhi, Amritsar & Ludhiana",
      servingSuggestions:
        "Pair with crisp tandoori roti, laccha paratha, or jeera rice.",
      allergens: ["Dairy"],
    },
    customization: null,
  },
  {
    id: "main-paneer-lababdar",
    name: "Paneer Lababdar",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    category: "Main Course",
    isVeg: true,
    isBestseller: false,
    popularity: 86,
    shortDescription:
      "Soft paneer batons in a rich onion-tomato-cashew gravy finished with grated cheese and coriander.",
    preparation: "Semi-Gravy",
    pieces: "10 paneer cubes",
    ingredients: [
      "Fresh Paneer",
      "Cashew Paste",
      "Charred Tomatoes",
      "Cardamom",
      "Grated Cheddar",
    ],
    price: 290,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "A luscious Mughlai-inspired curry combining chunky sautéed onions, sweet tomatoes, and velvety cashew paste studded with soft paneer.",
      servingSize: "380g (Serves 2)",
      spiceLevel: "Medium",
      cuisine: "North Indian / Mughlai",
      cookingMethod: "Slow Pan Simmer",
      origin: "North India",
      famousRegion: "Delhi & Jaipur",
      servingSuggestions:
        "Ideal with butter naan or stuffed kulcha.",
      allergens: ["Dairy", "Tree Nuts (Cashew)"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [{ label: "Regular", price: 0 }],
      addOns: [
        { id: "extra-cheese", name: "Extra Cheese", price: 35 },
        { id: "garlic-naan", name: "Butter Garlic Naan", price: 55 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "box-royal-veg-thali",
    name: "Royal Veg Meal Box",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    category: "Meal Boxes",
    isVeg: true,
    isBestseller: true,
    popularity: 90,
    shortDescription:
      "Complete solo feast with Paneer Lababdar, Dal Makhani, Jeera Rice, 2 Tandoori Rotis, and Gulab Jamun.",
    preparation: "Gravy",
    pieces: "5-item meal box",
    ingredients: [
      "Paneer Lababdar",
      "Dal Makhani",
      "Jeera Basmati",
      "Whole Wheat Roti",
      "Gulab Jamun",
    ],
    price: 315,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Thoughtfully portioned single-person Indian thali box balancing creamy curries, smoky tandoori breads, fragrant cumin rice, and a warm sweet finish.",
      servingSize: "620g (Serves 1)",
      spiceLevel: "Mild",
      cuisine: "North Indian",
      cookingMethod: "Multi-Course Kitchen Prep",
      origin: "Modern Indian Tiffin",
      famousRegion: "Pan-India",
      servingSuggestions:
        "Ready to eat straight from the compartmentalized thermal box.",
      allergens: ["Dairy", "Gluten", "Tree Nuts"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium"],
      preparations: [{ label: "Regular", price: 0 }],
      addOns: [
        { id: "mint-dip", name: "Mint Dip", price: 20 },
        { id: "extra-raita", name: "Boondi Raita", price: 30 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "box-tandoori-chicken-bowl",
    name: "Tandoori Chicken Biryani Box",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    category: "Meal Boxes",
    isVeg: false,
    isBestseller: false,
    popularity: 88,
    shortDescription:
      "Smoky Chicken Tikka served over saffron jeera rice with makhani drizzle, mint chutney, and slaw.",
    preparation: "Semi-Gravy",
    pieces: "4 chicken pcs + rice",
    ingredients: [
      "Chicken Tikka",
      "Saffron Rice",
      "Makhani Drizzle",
      "Pickled Onions",
      "Mint Chutney",
    ],
    price: 330,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "A high-protein, grab-and-go power box pairing char-grilled chicken tikka with aromatic saffron rice and a side of velvety makhani sauce.",
      servingSize: "520g (Serves 1)",
      spiceLevel: "Medium",
      cuisine: "Contemporary North Indian",
      cookingMethod: "Tandoor & Steam",
      origin: "TasteVille Kitchen",
      famousRegion: "Urban India",
      servingSuggestions:
        "Drizzle the warm makhani sauce over the rice just before digging in.",
      allergens: ["Dairy"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 20 },
      ],
      addOns: [
        { id: "mint-dip", name: "Mint Dip", price: 20 },
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "combo-tikka-naan-feast",
    name: "Chicken Tikka & Garlic Naan Combo",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    category: "Combos",
    isVeg: false,
    isBestseller: true,
    popularity: 94,
    shortDescription:
      "4 pcs Chicken Tikka, mini Butter Chicken gravy, 2 Butter Garlic Naans, and Masala Chaas.",
    preparation: "Gravy",
    pieces: "4 pcs tikka + 2 naans + drink",
    ingredients: [
      "Chicken Tikka",
      "Makhani Gravy",
      "Roasted Garlic Naan",
      "Spiced Buttermilk",
    ],
    price: 449,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Our crowd-favorite duo bringing together smoky tandoori starters, rich butter chicken dip, blistered garlic naan, and cooling spiced buttermilk.",
      servingSize: "750g (Serves 1-2)",
      spiceLevel: "Medium",
      cuisine: "North Indian",
      cookingMethod: "Clay Tandoor",
      origin: "Delhi Dhaba Culture",
      famousRegion: "North India",
      servingSuggestions:
        "Tear warm garlic naan, wrap a piece of tikka, and dip into the makhani gravy.",
      allergens: ["Dairy", "Gluten"],
    },
    customization: {
      spiceLevels: ["Mild", "Medium", "Hot"],
      preparations: [
        { label: "Regular", price: 0 },
        { label: "Extra smoky", price: 25 },
      ],
      addOns: [
        { id: "mint-dip", name: "Mint Dip", price: 20 },
        { id: "extra-cheese", name: "Extra Cheese", price: 35 },
        { id: "extra-chicken-piece", name: "Extra Chicken Piece", price: 45 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "combo-paneer-biryani-duo",
    name: "Paneer Tikka & Biryani Party Combo",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    category: "Combos",
    isVeg: true,
    isBestseller: false,
    popularity: 84,
    shortDescription:
      "Smoked Paneer Tikka (4 pcs), Subz Zafrani Biryani, Burhani Raita, and 2 Mango Lassis.",
    preparation: "Dry",
    pieces: "Combo for 2",
    ingredients: [
      "Smoked Paneer",
      "Saffron Basmati",
      "Mint Raita",
      "Alphonso Mango Lassi",
    ],
    price: 549,
    customizable: false,
    moreInfo: {
      detailedDescription:
        "A value-packed vegetarian celebration combo for two, pairing smoky tandoori paneer with aromatic dum biryani and chilled mango lassi.",
      servingSize: "1.1kg (Serves 2)",
      spiceLevel: "Mild",
      cuisine: "North Indian",
      cookingMethod: "Tandoor & Dum",
      origin: "TasteVille Specials",
      famousRegion: "Pan-India",
      servingSuggestions:
        "Great for study nights, hackathon fuel, or weekend dinners.",
      allergens: ["Dairy", "Tree Nuts"],
    },
    customization: null,
  },
  {
    id: "dessert-gulab-jamun",
    name: "Warm Gulab Jamun with Pistachio",
    image:
      "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=800&q=80",
    category: "Desserts",
    isVeg: true,
    isBestseller: true,
    popularity: 92,
    shortDescription:
      "Melt-in-the-mouth khoya dumplings soaked in warm cardamom-rose sugar syrup.",
    preparation: "Gravy",
    pieces: "3 pieces",
    ingredients: [
      "Reduced Khoya",
      "Green Cardamom",
      "Kannauj Rose Water",
      "Slivered Pistachios",
    ],
    price: 135,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Hand-rolled milk-solid dumplings fried gently in pure ghee until deep mahogany, then steeped in fragrant saffron-cardamom syrup.",
      servingSize: "180g (3 pcs)",
      spiceLevel: "Sweet",
      cuisine: "Indian Mithai",
      cookingMethod: "Slow Ghee Fry & Syrup Steep",
      origin: "Mughal Era / Northern India",
      famousRegion: "Pan-India",
      servingSuggestions:
        "Serve warm on its own or topped with a scoop of vanilla bean ice cream.",
      allergens: ["Dairy", "Gluten", "Tree Nuts (Pistachio)"],
    },
    customization: {
      spiceLevels: [],
      preparations: [{ label: "Warm Classic", price: 0 }],
      addOns: [
        { id: "vanilla-scoop", name: "Vanilla Ice Cream Scoop", price: 45 },
        { id: "extra-pistachio", name: "Extra Pistachio Garnish", price: 20 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "dessert-rasmalai",
    name: "Saffron Kesar Rasmalai",
    image:
      "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=800&q=80",
    category: "Desserts",
    isVeg: true,
    isBestseller: false,
    popularity: 87,
    shortDescription:
      "Feather-light chhena discs chilled in thickened saffron-almond rabri milk.",
    preparation: "Gravy",
    pieces: "2 pieces",
    ingredients: [
      "Fresh Chhena",
      "Kashmiri Saffron",
      "Cardamom",
      "Almond Flakes",
    ],
    price: 155,
    customizable: false,
    moreInfo: {
      detailedDescription:
        "Delicate poached cottage-cheese patties soaked overnight in chilled saffron-infused reduced milk and garnished with toasted nuts.",
      servingSize: "200g (2 pcs)",
      spiceLevel: "Sweet",
      cuisine: "Bengali / East Indian",
      cookingMethod: "Poached & Chilled",
      origin: "Kolkata, West Bengal",
      famousRegion: "Bengal & Odisha",
      servingSuggestions:
        "Best served chilled straight from the refrigerator.",
      allergens: ["Dairy", "Tree Nuts (Almond, Pistachio)"],
    },
    customization: null,
  },
  {
    id: "bev-mango-lassi",
    name: "Alphonso Mango Lassi",
    image:
      "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80",
    category: "Beverages",
    isVeg: true,
    isBestseller: true,
    popularity: 95,
    shortDescription:
      "Velvety probiotic yogurt blended with ripe Ratnagiri Alphonso mango pulp and a hint of cardamom.",
    preparation: "Gravy",
    pieces: "350 ml glass",
    ingredients: [
      "Ratnagiri Alphonso Mango",
      "Fresh Dahi",
      "Cardamom",
      "Saffron Strands",
    ],
    price: 145,
    customizable: true,
    moreInfo: {
      detailedDescription:
        "Thick, creamy traditional lassi churned with sweet Alphonso mango puree and topped with a pinch of crushed green cardamom.",
      servingSize: "350 ml",
      spiceLevel: "Sweet",
      cuisine: "Punjabi / Indian",
      cookingMethod: "Chilled Hand-Churned",
      origin: "Punjab",
      famousRegion: "Amritsar, Chandigarh & Mumbai",
      servingSuggestions:
        "Ideal cooling companion for spicy tandoori starters and biryanis.",
      allergens: ["Dairy"],
    },
    customization: {
      spiceLevels: [],
      preparations: [
        { label: "Regular Sweet", price: 0 },
        { label: "Less Sugar", price: 0 },
      ],
      addOns: [
        { id: "chia-seeds", name: "Soaked Sabja Seeds", price: 15 },
        { id: "extra-pistachio", name: "Roasted Pistachio Topping", price: 25 },
      ],
      allowSpecialInstructions: true,
    },
  },
  {
    id: "bev-masala-chaas",
    name: "Smoked Jeera Masala Chaas",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    category: "Beverages",
    isVeg: true,
    isBestseller: false,
    popularity: 80,
    shortDescription:
      "Refreshing spiced buttermilk churned with roasted cumin, mint, ginger, and black salt.",
    preparation: "Gravy",
    pieces: "350 ml glass",
    ingredients: [
      "Churned Curd",
      "Roasted Cumin",
      "Fresh Mint",
      "Kala Namak",
      "Curry Leaves",
    ],
    price: 95,
    customizable: false,
    moreInfo: {
      detailedDescription:
        "Light, digestive buttermilk whisked with toasted cumin powder, crushed mint leaves, and Himalayan black salt.",
      servingSize: "350 ml",
      spiceLevel: "Mild",
      cuisine: "Gujarati / Rajasthani",
      cookingMethod: "Chilled Whisked",
      origin: "Western India",
      famousRegion: "Gujarat & Rajasthan",
      servingSuggestions:
        "Sip alongside heavy main courses or biryanis to refresh your palate.",
      allergens: ["Dairy"],
    },
    customization: null,
  },
];

/**
 * Computes unit price and line total for a dish with selected customization options.
 */
export function calculateCustomizedPrice(item, selection = {}, quantity = 1) {
  const basePrice = Number(item?.price) || 0;
  const prepPrice = Number(selection?.preparation?.price) || 0;
  const addOnsPrice = Array.isArray(selection?.addOns)
    ? selection.addOns.reduce((sum, addOn) => sum + (Number(addOn?.price) || 0), 0)
    : 0;
  const unitPrice = basePrice + prepPrice + addOnsPrice;
  const safeQty = Math.max(1, Number(quantity) || 1);
  return {
    basePrice,
    prepPrice,
    addOnsPrice,
    unitPrice,
    totalPrice: unitPrice * safeQty,
  };
}

/**
 * Filters and sorts food items by search query, dietary preference, category,
 * bestseller flag, and sort order.
 */
export function filterAndSortFoodItems(
  items,
  {
    searchQuery = "",
    dietary = "all",
    category = "All",
    bestsellersOnly = false,
    sortBy = "popularity",
  } = {}
) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = (items || []).filter((item) => {
    if (dietary === "veg" && !item.isVeg) return false;
    if (dietary === "nonveg" && item.isVeg) return false;
    if (category !== "All" && item.category !== category) return false;
    if (bestsellersOnly && !item.isBestseller) return false;

    if (query) {
      const haystack = [
        item.name,
        item.shortDescription,
        item.category,
        item.preparation,
        ...(item.ingredients || []),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "popularity") {
    sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }
  return sorted;
}
