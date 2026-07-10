export const menuCategories = [
  {
    id: "lunch-specials",
    title: "Lunch Specials",
  },
  {
    id: "starters",
    title: "Starters",
  },
  {
    id: "from-the-kitchen",
    title: "From the Kitchen",
  },
  {
    id: "sushi-entrees",
    title: "Sushi Bar Entrées",
  },
  {
    id: "sushi-rolls",
    title: "Sushi Rolls",
  },
  {
    id: "party-platters",
    title: "Party Platters",
  },
  {
    id: "drinks-desserts",
    title: "Drinks & Desserts",
  },
];

export const menuSections = [
  {
    id: "lunch-roll-specials",
    category: "lunch-specials",
    title: "Roll Specials",
    description: "Available Tuesday through Saturday from 11:00 AM to 3:00 PM.",
    items: [
      {
        id: "any-2-rolls",
        name: "Any 2 Rolls",
        price: 11.75,
        description: "Choose any two rolls from the available lunch selection.",
        options: [
          "California",
          "Boston",
          "Philadelphia",
          "Asparagus",
          "Sweet Potato",
          "Cucumber",
          "Avocado",
          "Spicy Tuna",
          "Salmon Skin",
          "Spicy Yellowtail",
          "Tuna",
          "Spicy Salmon",
          "Salmon",
          "Spicy Crabmeat",
          "Yellowtail",
          "Tuna Avocado",
          "Eel Avocado",
          "Peanut Avocado",
          "Alaska",
          "Avocado Cucumber",
        ],
        tags: [],
      },
      {
        id: "any-3-rolls",
        name: "Any 3 Rolls",
        price: 14.5,
        description: "Choose any three rolls from the available lunch selection.",
        options: [
          "California",
          "Boston",
          "Philadelphia",
          "Asparagus",
          "Sweet Potato",
          "Cucumber",
          "Avocado",
          "Spicy Tuna",
          "Salmon Skin",
          "Spicy Yellowtail",
          "Tuna",
          "Spicy Salmon",
          "Salmon",
          "Spicy Crabmeat",
          "Yellowtail",
          "Tuna Avocado",
          "Eel Avocado",
          "Peanut Avocado",
          "Alaska",
          "Avocado Cucumber",
        ],
        tags: [],
      },
    ],
  },

  {
    id: "lunch-sushi",
    category: "lunch-specials",
    title: "Sushi Lunch Specials",
    items: [
      {
        id: "sushi-lunch",
        name: "Sushi Lunch",
        price: 12,
        description: "5 pieces of sushi and a California roll.",
        tags: ["raw"],
      },
      {
        id: "sashimi-lunch",
        name: "Sashimi Lunch",
        price: 14,
        description: "10 pieces of assorted sashimi.",
        tags: ["raw"],
      },
      {
        id: "sushi-sashimi-lunch",
        name: "Sushi & Sashimi Lunch",
        price: 15,
        description:
          "7 pieces of sashimi, 3 pieces of sushi, and a California roll.",
        tags: ["raw"],
      },
      {
        id: "unagi-don",
        name: "Unagi Don",
        price: 13,
        description: "BBQ eel served over sushi rice.",
        tags: [],
      },
    ],
  },

  {
    id: "lunch-hibachi",
    category: "lunch-specials",
    title: "Hibachi Lunch",
    description: "Served with miso soup or house salad and fried rice.",
    items: [
      {
        id: "hibachi-lunch",
        name: "Hibachi Lunch",
        description: "",
        options: [
          { name: "Vegetable", price: 11.5, tags: ["vegetarian"] },
          { name: "Chicken", price: 11.5 },
          { name: "Steak", price: 13 },
          { name: "Shrimp", price: 13 },
          { name: "Salmon", price: 13 },
          { name: "Scallop", price: 13 },
        ],
        tags: [],
      },
    ],
  },

  {
    id: "lunch-bento",
    category: "lunch-specials",
    title: "Lunch Bento Boxes",
    description:
      "Served with a California roll, shumai, fried rice, miso soup, and house salad. No substitutions.",
    items: [
      {
        id: "lunch-bento-box",
        name: "Lunch Bento Box",
        options: [
          { name: "Vegetable Teriyaki", price: 14, tags: ["vegetarian"] },
          { name: "Chicken Teriyaki", price: 14 },
          { name: "Shrimp Teriyaki", price: 15 },
          { name: "Shrimp Tempura", price: 14 },
          { name: "Salmon Teriyaki", price: 15 },
          { name: "Steak Teriyaki", price: 15 },
        ],
        tags: [],
      },
    ],
  },

  {
    id: "soups-salads",
    category: "starters",
    title: "Soups & Salads",
    items: [
      {
        id: "house-salad",
        name: "House Garden Salad",
        price: 4.5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "avocado-salad",
        name: "Avocado Salad",
        price: 6.5,
        description:
          "Sliced avocado served over house salad with ginger dressing.",
        tags: ["vegetarian"],
      },
      {
        id: "seaweed-salad",
        name: "Seaweed Salad",
        price: 5.5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "kani-salad",
        name: "Kani Salad",
        price: 6.5,
        description: "Spicy crabmeat with cucumber, masago, and crunch.",
        tags: ["spicy"],
      },
      {
        id: "miso-soup",
        name: "Miso Soup",
        price: 2,
        description: "Soybean broth with tofu, scallions, and seaweed.",
        tags: [],
      },
      {
        id: "seafood-miso-soup",
        name: "Seafood Miso Soup",
        price: 7,
        description:
          "Scallop, jumbo shrimp, crabmeat, and vegetables in soybean broth.",
        tags: [],
      },
    ],
  },

  {
    id: "appetizers",
    category: "starters",
    title: "Appetizers",
    description: "Begin your meal with a hot or cold starter.",
    items: [
      {
        id: "edamame",
        name: "Edamame",
        price: 6,
        description: "Steamed soybeans with sea salt.",
        tags: ["vegetarian"],
      },
      {
        id: "garlic-edamame",
        name: "Garlic Edamame",
        price: 6,
        description: "Steamed soybeans tossed in spicy garlic sauce.",
        tags: ["vegetarian", "spicy"],
      },
      {
        id: "harumaki",
        name: "Harumaki",
        price: 6,
        description: "Five deep-fried Japanese spring rolls.",
        tags: [],
      },
      {
        id: "pork-gyoza",
        name: "Pork Gyoza",
        price: 6.5,
        description: "Six pan-fried pork dumplings.",
        tags: [],
      },
      {
        id: "vegetable-gyoza",
        name: "Vegetable Gyoza",
        price: 6.5,
        description: "Pan-fried vegetable dumplings.",
        tags: ["vegetarian"],
      },
      {
        id: "chicken-yakitori",
        name: "Chicken Yakitori",
        price: 7,
        description:
          "Two grilled chicken skewers finished with teriyaki sauce.",
        tags: [],
      },
      {
        id: "vegetable-tempura",
        name: "Vegetable Tempura",
        price: 7,
        description: "Eight pieces.",
        tags: ["vegetarian"],
      },
      {
        id: "shrimp-shumai",
        name: "Shrimp Shumai",
        price: 6.5,
        description: "Eight steamed shrimp dumplings.",
        tags: [],
      },
      {
        id: "sushi-appetizer",
        name: "Sushi Appetizer",
        price: 10,
        description: "Five pieces.",
        tags: ["raw"],
      },
      {
        id: "sashimi-appetizer",
        name: "Sashimi Appetizer",
        price: 11,
        description: "Seven pieces.",
        tags: ["raw"],
      },
      {
        id: "salmon-tartar",
        name: "Salmon Tartar",
        price: 10.5,
        description:
          "Fresh salmon and avocado mixed with sauce over mixed greens.",
        tags: ["raw"],
      },
      {
        id: "tuna-tartar",
        name: "Tuna Tartar",
        price: 10.5,
        description:
          "Fresh tuna and avocado mixed with sauce over mixed greens.",
        tags: ["raw"],
      },
      {
        id: "pepper-tuna-tataki",
        name: "Pepper Tuna Tataki",
        price: 11,
        description: "Seared tuna served over mixed greens with sauce.",
        tags: ["raw"],
      },
      {
        id: "shrimp-tempura-appetizer",
        name: "Shrimp Tempura",
        price: 9,
        description: "Lightly battered jumbo shrimp and vegetables.",
        tags: [],
      },
      {
        id: "crab-rangoon",
        name: "Crab Rangoon",
        price: 6.5,
        description: "Six pieces.",
        tags: [],
      },
      {
        id: "taiwanese-popcorn-chicken",
        name: "Taiwanese Popcorn Chicken",
        price: 8,
        description: "",
        tags: [],
      },
      {
        id: "scallion-pancakes",
        name: "Scallion Pancakes",
        price: 6,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "fried-calamari",
        name: "Fried Calamari",
        price: 9,
        description: "",
        tags: [],
      },
      {
        id: "tokyo-cafe-wings",
        name: "Tokyo Cafe Wings",
        price: 8,
        description:
          "Seven crispy fried chicken wings with five-spice seasoning.",
        tags: [],
      },
    ],
  },

  {
    id: "hibachi-teriyaki",
    category: "from-the-kitchen",
    title: "Hibachi & Teriyaki",
    description: "Served with salad, vegetables, and fried rice.",
    items: [
      {
        id: "hibachi",
        name: "Hibachi",
        options: [
          { name: "Vegetable", price: 16, tags: ["vegetarian"] },
          { name: "Chicken", price: 18 },
          { name: "Shrimp", price: 20 },
          { name: "Steak", price: 21 },
          { name: "Salmon", price: 20 },
          { name: "Scallop", price: 21 },
          { name: "Chicken & Shrimp", price: 20 },
          { name: "Chicken & Steak", price: 20 },
          { name: "Chicken & Salmon", price: 20 },
          { name: "Chicken & Scallop", price: 20 },
          { name: "Steak & Scallop", price: 23 },
          { name: "Steak & Shrimp", price: 23 },
          { name: "Steak & Salmon", price: 23 },
          { name: "Shrimp & Scallop", price: 23 },
          { name: "Shrimp & Salmon", price: 23 },
          { name: "Salmon & Scallop", price: 23 },
        ],
        tags: [],
      },
      {
        id: "teriyaki",
        name: "Teriyaki",
        options: [
          { name: "Chicken", price: 18 },
          { name: "Steak", price: 21 },
          { name: "Salmon", price: 20 },
          { name: "Shrimp", price: 20 },
        ],
        tags: [],
      },
      {
        id: "general-tsos-chicken",
        name: "General Tso's Chicken",
        description: "Served with white rice, broccoli, and miso soup.",
        options: [
          { name: "Lunch", price: 11 },
          { name: "Dinner", price: 18 },
        ],
        tags: ["spicy"],
      },
    ],
  },

  {
    id: "noodles-rice",
    category: "from-the-kitchen",
    title: "Noodles & Fried Rice",
    items: [
      {
        id: "lo-mein",
        name: "Lo Mein",
        description: "Stir-fried egg noodles with vegetables.",
        options: [
          { name: "Vegetable", price: 12.5, tags: ["vegetarian"] },
          { name: "Chicken", price: 12.5 },
          { name: "Shrimp", price: 13.99 },
          { name: "Seafood", price: 13.99 },
        ],
        tags: [],
      },
      {
        id: "yaki-udon",
        name: "Yaki Udon",
        description: "Stir-fried thick noodles with vegetables.",
        options: [
          { name: "Vegetable", price: 12.5, tags: ["vegetarian"] },
          { name: "Chicken", price: 12.5 },
          { name: "Shrimp", price: 14 },
          { name: "Seafood", price: 14 },
        ],
        tags: [],
      },
      {
        id: "fried-rice",
        name: "Fried Rice",
        description: "Teppan-fried rice with egg.",
        options: [
          { name: "Vegetable", price: 11.5, tags: ["vegetarian"] },
          { name: "Chicken", price: 11.5 },
          { name: "Shrimp", price: 13 },
          { name: "Seafood", price: 13 },
        ],
        tags: [],
      },
      {
        id: "shrimp-udon-soup",
        name: "Shrimp Udon Soup",
        price: 17,
        description: "",
        tags: [],
      },
    ],
  },

  {
    id: "side-orders",
    category: "from-the-kitchen",
    title: "Side Orders",
    items: [
      {
        id: "hibachi-fried-rice",
        name: "Hibachi Fried Rice",
        price: 3.99,
        description: "Pan-fried rice with egg and onions.",
        tags: [],
      },
      {
        id: "white-rice",
        name: "White Rice",
        price: 2,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "extra-sauce",
        name: "Extra Sauce",
        price: 0.5,
        description: "",
        tags: [],
      },
      {
        id: "hibachi-noodles",
        name: "Hibachi Noodles",
        price: 4.99,
        description: "",
        tags: [],
      },
    ],
  },

  {
    id: "dinner-bento",
    category: "from-the-kitchen",
    title: "Dinner Bento Boxes",
    description:
      "Served with four shrimp shumai, a California roll, fried rice, soup, and salad. No substitutions.",
    items: [
      {
        id: "dinner-bento-box",
        name: "Dinner Bento Box",
        options: [
          { name: "Vegetable", price: 21, tags: ["vegetarian"] },
          { name: "Chicken", price: 21 },
          { name: "Steak", price: 23 },
          { name: "Shrimp", price: 23 },
          { name: "Salmon", price: 23 },
          { name: "Shrimp Tempura", price: 23 },
        ],
        tags: [],
      },
    ],
  },
    {
    id: "sushi-bar-entrees",
    category: "sushi-entrees",
    title: "Sushi Bar Entrées",
    description: "Served with miso soup.",
    items: [
      {
        id: "maki-combo-a",
        name: "Maki Combo A",
        price: 16.5,
        description:
          "Tuna roll, salmon roll, and California roll.",
        tags: ["raw"],
      },
      {
        id: "maki-combo-b",
        name: "Maki Combo B",
        price: 17.5,
        description:
          "Spicy tuna roll, spicy salmon roll, and spicy yellowtail roll.",
        tags: ["raw", "spicy"],
      },
      {
        id: "sushi-4-me",
        name: "Sushi 4 Me",
        price: 20,
        description:
          "9 pieces of assorted sushi and a California roll.",
        tags: ["raw"],
      },
      {
        id: "sashimi-4-me",
        name: "Sashimi 4 Me",
        price: 22,
        description:
          "16 pieces of assorted sashimi and a bowl of sushi rice.",
        tags: ["raw"],
      },
      {
        id: "sushi-sashimi-combo-4-me",
        name: "Sushi & Sashimi Combo 4 Me",
        price: 26,
        description:
          "5 pieces of sushi, 9 pieces of sashimi, and a spicy tuna roll.",
        tags: ["raw", "spicy"],
      },
      {
        id: "sushi-4-us",
        name: "Sushi 4 Us",
        price: 40,
        description:
          "16 pieces of sushi with a spicy tuna roll and a shrimp tempura roll.",
        tags: ["raw", "spicy"],
      },
      {
        id: "sushi-sashimi-combo-4-us",
        name: "Sushi & Sashimi Combo 4 Us",
        price: 56,
        description:
          "10 pieces of sushi, 18 pieces of sashimi, a spicy tuna roll, and a rainbow roll.",
        tags: ["raw", "spicy"],
      },
      {
        id: "tri-color-sushi",
        name: "Tri-Color Sushi",
        price: 22,
        description:
          "3 pieces of salmon sushi, 3 pieces of tuna sushi, 3 pieces of yellowtail sushi, and a salmon avocado roll.",
        tags: ["raw"],
      },
      {
        id: "tuna-lover",
        name: "Tuna Lover",
        price: 21,
        description:
          "5 pieces of tuna sushi, 3 pieces of tuna sashimi, and a tuna roll.",
        tags: ["raw"],
      },
      {
        id: "salmon-lover",
        name: "Salmon Lover",
        price: 21,
        description:
          "5 pieces of salmon sushi, 3 pieces of salmon sashimi, and a salmon roll.",
        tags: ["raw"],
      },
      {
        id: "eel-lover",
        name: "Eel Lover",
        price: 21,
        description:
          "5 pieces of eel sushi, 3 pieces of eel sashimi, and an eel avocado roll.",
        tags: [],
      },
      {
        id: "poke-bowl",
        name: "Poke Bowl",
        price: 16,
        description:
          "Salmon or tuna with avocado, seaweed salad, cucumber, crispy onion, sushi rice, and furikake.",
        tags: ["raw"],
      },
    ],
  },

  {
    id: "signature-rolls",
    category: "sushi-rolls",
    title: "Signature Rolls",
    description: "Eight pieces per order.",
    items: [
      {
        id: "tiger-eye-roll",
        name: "Tiger Eye Roll",
        price: 15.5,
        description:
          "Fresh tuna, salmon, yellowtail, crabmeat, and avocado rolled in kelp paper, topped with jalapeño and hot sauce.",
        tags: ["raw", "spicy"],
      },
      {
        id: "coconut-roll",
        name: "Coconut Roll",
        price: 14,
        description:
          "Pineapple, cream cheese, and coconut shrimp topped with avocado, eel sauce, and cashews.",
        tags: [],
      },
      {
        id: "rainbow-roll",
        name: "Rainbow Roll",
        price: 13,
        description:
          "Crabmeat, avocado, and cucumber topped with assorted fish.",
        tags: ["raw"],
      },
      {
        id: "spicy-girl-roll",
        name: "Spicy Girl Roll",
        price: 14.5,
        description:
          "Pepper tuna and avocado topped with spicy tuna and tobiko.",
        tags: ["raw", "spicy"],
      },
      {
        id: "dragon-roll",
        name: "Dragon Roll",
        price: 13,
        description:
          "Eel and cucumber topped with avocado and eel sauce.",
        tags: [],
      },
      {
        id: "tokyo-beauty-roll",
        name: "Tokyo Beauty Roll",
        price: 14.5,
        description:
          "Shrimp tempura and cream cheese topped with avocado and pepper tuna.",
        tags: ["raw"],
      },
      {
        id: "fried-lobster-roll",
        name: "Fried Lobster Roll",
        price: 12,
        description:
          "Lobster salad inside a fried roll topped with spicy mayo and eel sauce.",
        tags: ["spicy"],
      },
      {
        id: "american-dream-roll",
        name: "American Dream Roll",
        price: 14.5,
        description:
          "Shrimp tempura and cucumber topped with eel, avocado, and eel sauce.",
        tags: [],
      },
      {
        id: "sunset-roll",
        name: "Sunset Roll",
        price: 14.5,
        description:
          "Spicy salmon and asparagus topped with fresh salmon, tuna, and tobiko.",
        tags: ["raw", "spicy"],
      },
      {
        id: "volcano-roll",
        name: "Volcano Roll",
        price: 12,
        description:
          "A lightly fried sushi roll topped with spicy tuna, eel sauce, spicy mayo, and tobiko.",
        tags: ["raw", "spicy"],
      },
      {
        id: "paradise-roll",
        name: "Paradise Roll",
        price: 15.5,
        description:
          "Spicy yellowtail topped with salmon, yellowtail, and jalapeño.",
        tags: ["raw", "spicy"],
      },
      {
        id: "godzilla-roll",
        name: "Godzilla Roll",
        price: 13,
        description:
          "Shrimp tempura and cucumber topped with spicy crabmeat.",
        tags: ["spicy"],
      },
      {
        id: "sweetie-roll",
        name: "Sweetie Roll",
        price: 13,
        description:
          "Spicy tuna, tamago, avocado, and tobiko rolled in soybean paper.",
        tags: ["raw", "spicy"],
      },
      {
        id: "angel-roll",
        name: "Angel Roll",
        price: 14,
        description:
          "Spicy crabmeat topped with eel, shrimp, and avocado.",
        tags: ["spicy"],
      },
      {
        id: "pink-lady",
        name: "Pink Lady",
        price: 14,
        description:
          "Shrimp tempura, eel, and avocado rolled in soybean paper.",
        tags: [],
      },
      {
        id: "dinosaur-roll",
        name: "Dinosaur Roll",
        price: 14,
        description:
          "Salmon tempura topped with salmon and avocado.",
        tags: ["raw"],
      },
      {
        id: "french-dragon-roll",
        name: "French Dragon Roll",
        price: 13,
        description:
          "Spicy shrimp and avocado topped with crabmeat, eel sauce, and spicy mayo.",
        tags: ["spicy"],
      },
      {
        id: "out-of-control-roll",
        name: "Out of Control",
        price: 15.5,
        description:
          "Spicy crabmeat and avocado topped with seared tuna, salmon, yellowtail, and special sauce.",
        tags: ["raw", "spicy"],
      },
      {
        id: "black-spider-roll",
        name: "Black Spider",
        price: 14,
        description:
          "Soft-shell crab, crabmeat, and avocado topped with eel and avocado.",
        tags: [],
      },
      {
        id: "mango-tango-roll",
        name: "Mango Tango Roll",
        price: 14,
        description:
          "Lobster salad, shrimp, mango, and avocado rolled in soy paper.",
        tags: [],
      },
      {
        id: "newington-roll",
        name: "Newington Roll",
        price: 14.5,
        description:
          "Shrimp tempura topped with spicy tuna, scallion, crispy onion, and sauces.",
        tags: ["raw", "spicy"],
      },
    ],
  },

  {
    id: "basic-rolls",
    category: "sushi-rolls",
    title: "Basic Rolls",
    description: "Six pieces per order unless otherwise noted.",
    items: [
      {
        id: "california-roll",
        name: "California Roll",
        price: 6,
        description: "Crabmeat, avocado, and cucumber.",
        tags: [],
      },
      {
        id: "boston-roll",
        name: "Boston Roll",
        price: 7,
        description: "Shrimp, cucumber, lettuce, and mayonnaise.",
        tags: [],
      },
      {
        id: "tuna-roll",
        name: "Tuna Roll",
        price: 6.5,
        description: "",
        tags: ["raw"],
      },
      {
        id: "salmon-roll",
        name: "Salmon Roll",
        price: 6.5,
        description: "",
        tags: ["raw"],
      },
      {
        id: "yellowtail-scallion-roll",
        name: "Yellowtail Scallion Roll",
        price: 6.5,
        description: "",
        tags: ["raw"],
      },
      {
        id: "alaska-roll",
        name: "Alaska Roll",
        price: 7,
        description: "Salmon, avocado, and cucumber.",
        tags: ["raw"],
      },
      {
        id: "philadelphia-roll",
        name: "Philadelphia Roll",
        price: 7,
        description:
          "Smoked salmon, cucumber, and cream cheese.",
        tags: [],
      },
      {
        id: "tuna-avocado-roll",
        name: "Tuna Avocado Roll",
        price: 7,
        description: "",
        tags: ["raw"],
      },
      {
        id: "avocado-roll",
        name: "Avocado Roll",
        price: 5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "cucumber-roll",
        name: "Cucumber Roll",
        price: 5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "asparagus-roll",
        name: "Asparagus Roll",
        price: 5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "spicy-tuna-roll",
        name: "Spicy Tuna Roll",
        price: 7,
        description: "",
        tags: ["raw", "spicy"],
      },
      {
        id: "spicy-salmon-roll",
        name: "Spicy Salmon Roll",
        price: 7,
        description: "",
        tags: ["raw", "spicy"],
      },
      {
        id: "spicy-yellowtail-roll",
        name: "Spicy Yellowtail Roll",
        price: 7,
        description: "",
        tags: ["raw", "spicy"],
      },
      {
        id: "spicy-crabmeat-roll",
        name: "Spicy Crabmeat Roll",
        price: 7,
        description: "",
        tags: ["spicy"],
      },
      {
        id: "spicy-scallop-roll",
        name: "Spicy Scallop Roll",
        price: 8,
        description: "",
        tags: ["raw", "spicy"],
      },
      {
        id: "eel-avocado-roll",
        name: "Eel Avocado Roll",
        price: 7,
        description: "",
        tags: [],
      },
      {
        id: "eel-cucumber-roll",
        name: "Eel Cucumber Roll",
        price: 7,
        description: "",
        tags: [],
      },
      {
        id: "shrimp-avocado-cucumber-roll",
        name: "Shrimp, Avocado & Cucumber Roll",
        price: 7,
        description: "",
        tags: [],
      },
      {
        id: "peanut-avocado-roll",
        name: "Peanut Avocado Roll",
        price: 5.75,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "sweet-potato-roll",
        name: "Sweet Potato Roll",
        price: 5.75,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "salmon-skin-roll",
        name: "Salmon Skin Roll",
        price: 6,
        description: "",
        tags: [],
      },
      {
        id: "futo-maki",
        name: "Futo Maki",
        price: 7,
        description:
          "Five pieces with crabmeat, tamago, cucumber, avocado, and tobiko.",
        tags: [],
      },
      {
        id: "shrimp-tempura-roll",
        name: "Shrimp Tempura Roll",
        price: 7.5,
        description:
          "Lightly fried jumbo shrimp with avocado and cucumber.",
        tags: [],
      },
      {
        id: "rock-n-roll",
        name: "Rock 'n' Roll",
        price: 10,
        description:
          "Ten pieces with crabmeat, avocado, cucumber, and cream cheese, fried and finished with eel sauce.",
        tags: [],
      },
      {
        id: "spider-roll",
        name: "Spider Roll",
        price: 10,
        description:
          "Eight pieces with fried soft-shell crab, avocado, cucumber, and tobiko.",
        tags: [],
      },
      {
        id: "tofu-skin-roll",
        name: "Tofu Skin Roll",
        price: 5,
        description: "",
        tags: ["vegetarian"],
      },
      {
        id: "chicken-tempura-roll",
        name: "Chicken Tempura Roll",
        price: 7.5,
        description:
          "Lightly fried chicken with avocado and cucumber.",
        tags: [],
      },
      {
        id: "avocado-cucumber-roll",
        name: "Avocado Cucumber Roll",
        price: 5,
        description: "",
        tags: ["vegetarian"],
      },
    ],
  },

  {
    id: "sushi-sashimi-a-la-carte",
    category: "sushi-rolls",
    title: "Sushi or Sashimi",
    description: "À la carte. Two pieces per order.",
    items: [
      {
        id: "sushi-sashimi-a-la-carte-options",
        name: "Sushi or Sashimi",
        description: "Choose your selection.",
        options: [
          {
            name: "Tuna",
            price: 5.75,
            tags: ["raw"],
          },
          {
            name: "Salmon",
            price: 5.75,
            tags: ["raw"],
          },
          {
            name: "Shrimp",
            price: 5.5,
          },
          {
            name: "Crabmeat",
            price: 5.5,
          },
          {
            name: "Yellowtail",
            price: 5.5,
            tags: ["raw"],
          },
          {
            name: "White Tuna",
            price: 5.5,
            tags: ["raw"],
          },
          {
            name: "Red Snapper",
            price: 5.5,
            tags: ["raw"],
          },
          {
            name: "Eel",
            price: 5.75,
          },
          {
            name: "Mackerel",
            price: 5.75,
          },
          {
            name: "Smoked Salmon",
            price: 5.75,
          },
          {
            name: "Octopus",
            price: 5.75,
          },
          {
            name: "Flying Fish Roe",
            price: 5.5,
            tags: ["raw"],
          },
          {
            name: "Scallop",
            price: 6.5,
            tags: ["raw"],
          },
          {
            name: "Tamago",
            price: 5,
          },
          {
            name: "Tofu Skin",
            price: 5,
            tags: ["vegetarian"],
          },
        ],
        tags: [],
      },
    ],
  },

  {
    id: "party-platters",
    category: "party-platters",
    title: "Party Platters",
    description:
      "Sushi and roll combinations prepared for sharing.",
    items: [
      {
        id: "platter-a",
        name: "Platter A",
        price: 45,
        description:
          "50 pieces: California rolls, peanut avocado rolls, spicy crabmeat rolls, spicy tuna rolls, and shrimp tempura rolls.",
        tags: ["raw", "spicy"],
      },
      {
        id: "platter-b",
        name: "Platter B",
        price: 60,
        description:
          "54 pieces: California rolls, tuna rolls, spicy salmon rolls, rainbow rolls, Godzilla rolls, and French Dragon rolls.",
        tags: ["raw", "spicy"],
      },
      {
        id: "party-c",
        name: "Party C",
        price: 63,
        description:
          "48 pieces: salmon sushi, tuna sushi, shrimp sushi, futo maki, California rolls, salmon rolls, and Out of Control rolls.",
        tags: ["raw"],
      },
      {
        id: "platter-d",
        name: "Platter D",
        price: 90,
        description:
          "92 pieces: rainbow rolls, salmon rolls, shrimp tempura rolls, dragon rolls, California rolls, tuna rolls, spicy tuna rolls, and spicy crabmeat rolls.",
        tags: ["raw", "spicy"],
      },
    ],
  },

  {
    id: "drinks",
    category: "drinks-desserts",
    title: "Drinks",
    items: [
      {
        id: "japanese-soda",
        name: "Japanese Soda",
        price: 3,
        description: "Ask about available flavors.",
        tags: [],
      },
      {
        id: "canned-soda",
        name: "Canned Soda",
        price: 2,
        description:
          "Sprite, Coca-Cola, Diet Coke, Ginger Ale, or Perrier sparkling water.",
        tags: [],
      },
      {
        id: "bubble-tea",
        name: "Bubble Tea",
        price: 5,
        description:
          "Black milk tea, brown sugar milk, Thai milk tea, coffee, strawberry, mango, taro, passionfruit, or grapefruit. Served with brown sugar boba jelly.",
        tags: [],
      },
    ],
  },

  {
    id: "desserts",
    category: "drinks-desserts",
    title: "Desserts",
    items: [
      {
        id: "fried-cheesecake",
        name: "Fried Cheesecake",
        price: 5,
        description: "",
        tags: [],
      },
      {
        id: "fried-ice-cream",
        name: "Fried Ice Cream",
        price: 5,
        description: "",
        tags: [],
      },
    ],
  },
];