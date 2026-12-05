import { describe, expect, it } from "vitest";

import { ANYTHING_EXTRA_PRICE, menuCategories } from "@/data/menu";

const category = (id: string) => {
  const match = menuCategories.find((entry) => entry.id === id);
  if (!match) throw new Error(`Missing menu category: ${id}`);
  return match;
};

const prices = (id: string) =>
  category(id).items.map((item) => [item.name, item.price]);

describe("MAZAJ menu prices", () => {
  it("keeps all ten customer-provided categories", () => {
    expect(menuCategories.map((entry) => entry.id)).toEqual([
      "soups",
      "breakfast",
      "bakery",
      "snacks",
      "mezze",
      "pasta",
      "chicken-wings",
      "french-fries",
      "rice-fried-chicken",
      "cold-sandwiches",
    ]);
  });

  it("keeps soup prices", () => {
    expect(prices("soups")).toEqual([
      ["Lentil Soup", 35],
      ["Mushroom Soup", 45],
      ["Corn Soup", 45],
      ["Cream Chicken Soup", 45],
    ]);
  });

  it("keeps breakfast prices", () => {
    expect(prices("breakfast")).toEqual([
      ["Ful with Oil", 55],
      ["Ful with Laban", 55],
      ["Hummus Fateh", 75],
      ["Ras Asfour Fateh", 85],
      ["Eggplant Fateh", 80],
      ["Chicken Fateh", 80],
      ["Falafel Plate", 40],
      ["Fried Eggs", 45],
      ["Egg Roll", 55],
      ["Sunny Side Eggs with Toast", 45],
    ]);
  });

  it("keeps every bakery size price", () => {
    expect(category("bakery").items.map(({ description, ...item }) => item)).toEqual([
      {
        name: "Zaatar",
        image: "zaatar",
        variants: [
          { size: "Small", price: 5 },
          { size: "Medium", price: 10 },
          { size: "Large", price: 20 },
        ],
      },
      {
        name: "Cheese",
        image: "cheese-pastry",
        variants: [
          { size: "Small", price: 5 },
          { size: "Medium", price: 20 },
          { size: "Large", price: 40 },
        ],
      },
      {
        name: "Muhammara with Cheese",
        image: "muhammara-cheese",
        variants: [
          { size: "Small", price: 15 },
          { size: "Medium", price: 30 },
          { size: "Large", price: 35 },
        ],
      },
      {
        name: "Meat",
        image: "meat-pastry",
        variants: [
          { size: "Small", price: 10 },
          { size: "Medium", price: 30 },
          { size: "Large", price: 45 },
        ],
      },
      {
        name: "Labneh",
        image: "labneh-pastry",
        variants: [
          { size: "Small", price: 5 },
          { size: "Medium", price: 20 },
          { size: "Large", price: 35 },
        ],
      },
      { name: "Shanklish", image: "shanklish", price: 45 },
    ]);
  });

  it("keeps snack prices", () => {
    expect(prices("snacks")).toEqual([
      ["Fajita Sandwich", 85],
      ["Philadelphia Sandwich", 95],
      ["Mazaj Sandwich", 100],
      ["Chicken Shawarma Sandwich", 85],
      ["Chicken Wrap", 85],
      ["Classic Burger", 90],
      ["American Burger", 120],
      ["Cheese Burger", 100],
      ["Shawarma Meat Sandwich", 80],
    ]);
  });

  it("keeps mezze prices", () => {
    expect(prices("mezze")).toEqual([
      ["Caesar Salad with Chicken", 90],
      ["Hummus Tahini", 35],
      ["Hummus Beirut", 45],
      ["Hummus with Pomegranate", 45],
      ["Hummus Pesto", 45],
      ["Hummus with Meat", 65],
      ["Mutabal Eggplant", 45],
      ["Mutabal Istanbul", 50],
    ]);
  });

  it("keeps pasta prices", () => {
    expect(prices("pasta")).toEqual([
      ["Chicken Alfredo Fettuccine", 120],
      ["Shrimp Alfredo Fettuccine", 150],
      ["Spaghetti Bolognese", 100],
      ["Bolognese al Forno", 120],
    ]);
  });

  it("keeps chicken wing prices", () => {
    expect(prices("chicken-wings")).toEqual([
      ["BBQ Fried Wings", 85],
      ["Honey Mustard Wings", 85],
      ["Buffalo Wings", 85],
    ]);
  });

  it("keeps fries and side prices", () => {
    expect(prices("french-fries")).toEqual([
      ["Finger Fries", 35],
      ["Cheese Fries", 45],
      ["Mozzarella Sticks", 45],
      ["Wedges", 45],
      ["Spicy Fries", 55],
      ["Loaded Fries", 55],
    ]);
  });

  it("keeps rice and fried chicken prices", () => {
    expect(prices("rice-fried-chicken")).toEqual([
      ["Rizo Classic", 95],
      ["Rizo BBQ", 95],
      ["Rizo Herbs", 95],
    ]);
  });

  it("keeps cold sandwich prices", () => {
    expect(prices("cold-sandwiches")).toEqual([
      ["Turkey Sandwich", 80],
      ["Halloumi Pesto Sandwich", 75],
      ["BBQ Sandwich", 90],
      ["Club Sandwich", 50],
      ["Nutella Club", 50],
    ]);
  });

  it("keeps the anything-extra charge", () => {
    expect(ANYTHING_EXTRA_PRICE).toBe(20);
  });
});
