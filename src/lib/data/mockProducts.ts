export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Salads" | "Bowls" | "Drinks" | "Sandwiches" | "Pita Pockets" | "Desserts" | "Spreads";
  imageUrl: string;
  isPopular?: boolean;
  kcal: number;
  protein: string;
  carbs: string;
  fat: string;
  type: "veg" | "non-veg";
}

export const mockProducts: Product[] = [
  {
    id: "p_1",
    name: "Green Goddess Salad",
    description: "Crisp romaine, avocado, cucumber, edamame, and our signature green goddess dressing.",
    price: 350,
    category: "Salads",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    kcal: 320,
    protein: "12g",
    carbs: "24g",
    fat: "18g",
    type: "veg"
  },
  {
    id: "p_2",
    name: "Mediterranean Quinoa Bowl",
    description: "Quinoa, cherry tomatoes, kalamata olives, feta cheese, and lemon herb vinaigrette.",
    price: 400,
    category: "Bowls",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    kcal: 450,
    protein: "15g",
    carbs: "55g",
    fat: "12g",
    type: "veg"
  },
  {
    id: "p_3",
    name: "Spicy Kale Caesar",
    description: "Baby kale, roasted chickpeas, parmesan shavings, and spicy tahini caesar dressing.",
    price: 320,
    category: "Salads",
    imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    kcal: 280,
    protein: "10g",
    carbs: "18g",
    fat: "14g",
    type: "veg"
  },
  {
    id: "p_4",
    name: "Sweet Potato Harvest Bowl",
    description: "Roasted sweet potatoes, wild rice, apples, pecans, mapel cider dressing.",
    price: 450,
    category: "Bowls",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isPopular: true,
    kcal: 520,
    protein: "14g",
    carbs: "72g",
    fat: "22g",
    type: "veg"
  },
  {
    id: "p_5",
    name: "Detox Green Juice",
    description: "Cold-pressed spinach, celery, apple, ginger, and lemon.",
    price: 200,
    category: "Drinks",
    imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    kcal: 80,
    protein: "2g",
    carbs: "18g",
    fat: "0g",
    type: "veg"
  },
  {
    id: "p_6",
    name: "Berry Glow Smoothie",
    description: "Mixed berries, banana, oat milk, and a dash of honey.",
    price: 250,
    category: "Drinks",
    imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7ddc085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    kcal: 210,
    protein: "4g",
    carbs: "42g",
    fat: "3g",
    type: "veg"
  }
];
