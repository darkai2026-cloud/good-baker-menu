export type MenuVariant = {
  size: "Small" | "Medium" | "Large";
  price: number;
};

export type MenuItem = {
  name: string;
  image: string;
  price?: number;
  variants?: MenuVariant[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const ANYTHING_EXTRA_PRICE = 20;

const item = (name: string, image: string, price: number): MenuItem => ({
  name,
  image,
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
