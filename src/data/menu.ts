export type MenuVariant = {
  size: "Small" | "Medium" | "Large";
  price: number;
};

export type MenuItem = {
  name: string;
  image: string;
  description: string;
  price?: number;
  variants?: MenuVariant[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const ANYTHING_EXTRA_PRICE = 20;

const descriptions: Record<string, string> = {
  "lentil-soup": "A comforting, smooth lentil soup with a gently seasoned finish.",
  "mushroom-soup": "Creamy mushroom soup with a rich, earthy flavour.",
  "corn-soup": "Sweet corn in a warm, creamy soup.",
  "cream-chicken-soup": "Tender chicken in a smooth, creamy soup.",
  "ful-with-oil": "Warm fava beans finished with oil, a traditional breakfast favourite.",
  "ful-with-laban": "Fava beans paired with creamy laban for a comforting breakfast.",
  "hummus-fateh": "Chickpeas layered with bread and creamy yogurt sauce.",
  "ras-asfour-fateh": "Bite-sized meat layered with bread and a creamy fateh sauce.",
  "eggplant-fateh": "Tender eggplant with bread and a creamy yogurt sauce.",
  "chicken-fateh": "Chicken layered with bread and a creamy yogurt sauce.",
  "falafel-plate": "Golden chickpea falafel with a crisp outside and a soft centre.",
  "fried-eggs": "Freshly fried eggs, a simple and satisfying breakfast.",
  "egg-roll": "A soft roll filled with eggs for a satisfying breakfast bite.",
  "sunny-side-eggs-toast": "Sunny-side-up eggs with golden toast.",
  "zaatar": "Freshly baked pastry topped with fragrant zaatar.",
  "cheese-pastry": "Golden baked pastry with a savoury cheese topping.",
  "muhammara-cheese": "Baked pastry with muhammara pepper spread and cheese.",
  "meat-pastry": "Freshly baked pastry topped with seasoned meat.",
  "labneh-pastry": "Baked pastry with smooth, tangy labneh.",
  "shanklish": "Traditional shanklish cheese with a rich, tangy flavour.",
  "fajita-sandwich": "A hearty sandwich inspired by bold fajita flavours.",
  "philadelphia-sandwich": "A satisfying Philadelphia-style sandwich with a savoury filling.",
  "mazaj-sandwich": "Our signature sandwich, made for a hearty, flavourful bite.",
  "chicken-shawarma-sandwich": "Seasoned chicken shawarma wrapped in soft bread.",
  "chicken-wrap": "A soft wrap with a savoury chicken filling.",
  "classic-burger": "A classic burger with a juicy patty in a soft bun.",
  "american-burger": "A hearty American-style burger packed with flavour.",
  "cheese-burger": "A juicy burger topped with melting cheese in a soft bun.",
  "shawarma-meat-sandwich": "Seasoned meat shawarma in soft bread.",
  "caesar-salad-chicken": "Chicken with crisp greens and creamy Caesar dressing.",
  "hummus-tahini": "Smooth chickpea hummus blended with sesame tahini.",
  "hummus-beirut": "Beirut-style hummus with a fresh, savoury finish.",
  "hummus-pomegranate": "Creamy chickpea hummus with a bright pomegranate finish.",
  "hummus-pesto": "Smooth hummus topped with aromatic pesto.",
  "hummus-meat": "Creamy hummus topped with savoury, seasoned meat.",
  "mutabal-eggplant": "A smooth eggplant dip with a rich, smoky flavour.",
  "mutabal-istanbul": "Istanbul-style eggplant dip with a creamy, savoury finish.",
  "chicken-alfredo-fettuccine": "Fettuccine with tender chicken in creamy Alfredo sauce.",
  "shrimp-alfredo-fettuccine": "Fettuccine with shrimp in a rich Alfredo sauce.",
  "spaghetti-bolognese": "Spaghetti with a hearty, savoury meat sauce.",
  "bolognese-al-forno": "Oven-baked pasta with a rich Bolognese meat sauce.",
  "bbq-fried-wings": "Golden fried chicken wings coated in smoky BBQ sauce.",
  "honey-mustard-wings": "Chicken wings with a sweet and tangy honey mustard glaze.",
  "buffalo-wings": "Chicken wings coated in bold, tangy Buffalo sauce.",
  "finger-fries": "Golden, crisp-cut potato fries.",
  "cheese-fries": "Crisp fries topped with melting cheese.",
  "mozzarella-sticks": "Golden crumb-coated mozzarella with a melting cheese centre.",
  "wedges": "Chunky potato wedges with a crisp, golden finish.",
  "spicy-fries": "Golden fries with a lively, spicy seasoning.",
  "loaded-fries": "A generous portion of fries piled with savoury toppings.",
  "rizo-classic": "Seasoned rice paired with golden fried chicken.",
  "rizo-bbq": "Rice and fried chicken with a smoky BBQ finish.",
  "rizo-herbs": "Rice and fried chicken with aromatic herb flavours.",
  "turkey-sandwich": "A satisfying sandwich with a savoury turkey filling.",
  "halloumi-pesto-sandwich": "Halloumi cheese and aromatic pesto layered in bread.",
  "bbq-sandwich": "A hearty sandwich with rich, smoky BBQ flavours.",
  "club-sandwich": "A classic layered sandwich for a satisfying bite.",
  "nutella-club": "Layers of bread with a rich Nutella chocolate-hazelnut filling."
};

const item = (name: string, image: string, price: number): MenuItem => ({
  name,
  image,
  description: descriptions[image] ?? "",
  price,
});

const sized = (
  name: string,
  image: string,
  small: number,
  medium: number,
  large: number,
): MenuItem => ({
  name,
  image,
  description: descriptions[image] ?? "",
  variants: [
    { size: "Small", price: small },
    { size: "Medium", price: medium },
    { size: "Large", price: large },
  ],
});

export const menuCategories: MenuCategory[] = [
  {
    id: "soups",
    name: "Soups",
    items: [
      item("Lentil Soup", "lentil-soup", 35),
      item("Mushroom Soup", "mushroom-soup", 45),
      item("Corn Soup", "corn-soup", 45),
      item("Cream Chicken Soup", "cream-chicken-soup", 45),
    ],
  },
  {
    id: "breakfast",
    name: "Breakfast",
    items: [
      item("Ful with Oil", "ful-with-oil", 55),
      item("Ful with Laban", "ful-with-laban", 55),
      item("Hummus Fateh", "hummus-fateh", 75),
      item("Ras Asfour Fateh", "ras-asfour-fateh", 85),
      item("Eggplant Fateh", "eggplant-fateh", 80),
      item("Chicken Fateh", "chicken-fateh", 80),
      item("Falafel Plate", "falafel-plate", 40),
      item("Fried Eggs", "fried-eggs", 45),
      item("Egg Roll", "egg-roll", 55),
      item("Sunny Side Eggs with Toast", "sunny-side-eggs-toast", 45),
    ],
  },
  {
    id: "bakery",
    name: "Bakery & Pastries",
    items: [
      sized("Zaatar", "zaatar", 5, 10, 20),
      sized("Cheese", "cheese-pastry", 5, 20, 40),
      sized("Muhammara with Cheese", "muhammara-cheese", 15, 30, 35),
      sized("Meat", "meat-pastry", 10, 30, 45),
      sized("Labneh", "labneh-pastry", 5, 20, 35),
      item("Shanklish", "shanklish", 45),
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    items: [
      item("Fajita Sandwich", "fajita-sandwich", 85),
      item("Philadelphia Sandwich", "philadelphia-sandwich", 95),
      item("Mazaj Sandwich", "mazaj-sandwich", 100),
      item("Chicken Shawarma Sandwich", "chicken-shawarma-sandwich", 85),
      item("Chicken Wrap", "chicken-wrap", 85),
      item("Classic Burger", "classic-burger", 90),
      item("American Burger", "american-burger", 120),
      item("Cheese Burger", "cheese-burger", 100),
      item("Shawarma Meat Sandwich", "shawarma-meat-sandwich", 80),
    ],
  },
  {
    id: "mezze",
    name: "Mezze",
    items: [
      item("Caesar Salad with Chicken", "caesar-salad-chicken", 90),
      item("Hummus Tahini", "hummus-tahini", 35),
      item("Hummus Beirut", "hummus-beirut", 45),
      item("Hummus with Pomegranate", "hummus-pomegranate", 45),
      item("Hummus Pesto", "hummus-pesto", 45),
      item("Hummus with Meat", "hummus-meat", 65),
      item("Mutabal Eggplant", "mutabal-eggplant", 45),
      item("Mutabal Istanbul", "mutabal-istanbul", 50),
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    items: [
      item("Chicken Alfredo Fettuccine", "chicken-alfredo-fettuccine", 120),
      item("Shrimp Alfredo Fettuccine", "shrimp-alfredo-fettuccine", 150),
      item("Spaghetti Bolognese", "spaghetti-bolognese", 100),
      item("Bolognese al Forno", "bolognese-al-forno", 120),
    ],
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    items: [
      item("BBQ Fried Wings", "bbq-fried-wings", 85),
      item("Honey Mustard Wings", "honey-mustard-wings", 85),
      item("Buffalo Wings", "buffalo-wings", 85),
    ],
  },
  {
    id: "french-fries",
    name: "French Fries",
    items: [
      item("Finger Fries", "finger-fries", 35),
      item("Cheese Fries", "cheese-fries", 45),
      item("Mozzarella Sticks", "mozzarella-sticks", 45),
      item("Wedges", "wedges", 45),
      item("Spicy Fries", "spicy-fries", 55),
      item("Loaded Fries", "loaded-fries", 55),
    ],
  },
  {
    id: "rice-fried-chicken",
    name: "Rice & Fried Chicken",
    items: [
      item("Rizo Classic", "rizo-classic", 95),
      item("Rizo BBQ", "rizo-bbq", 95),
      item("Rizo Herbs", "rizo-herbs", 95),
    ],
  },
  {
    id: "cold-sandwiches",
    name: "Cold Sandwiches",
    items: [
      item("Turkey Sandwich", "turkey-sandwich", 80),
      item("Halloumi Pesto Sandwich", "halloumi-pesto-sandwich", 75),
      item("BBQ Sandwich", "bbq-sandwich", 90),
      item("Club Sandwich", "club-sandwich", 50),
      item("Nutella Club", "nutella-club", 50),
    ],
  },
];

export const formatPrice = (price: number) => `GH₵ ${price.toFixed(2)}`;
