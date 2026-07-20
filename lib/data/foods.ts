import { FoodItem } from "@/lib/types";

// Macro values per stated serving size.
export const foods: FoodItem[] = [
  { id: "eggs", name: "Eggs", servingSize: "1 large egg", calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3 },
  { id: "chicken-breast", name: "Chicken Breast", servingSize: "100g, cooked", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { id: "chicken-thigh", name: "Chicken Thigh", servingSize: "100g, cooked", calories: 209, protein: 26, carbs: 0, fat: 10.9 },
  { id: "rice", name: "Rice", servingSize: "1 cup, cooked", calories: 206, protein: 4.3, carbs: 45, fat: 0.4 },
  { id: "brown-rice", name: "Brown Rice", servingSize: "1 cup, cooked", calories: 216, protein: 5, carbs: 45, fat: 1.8 },
  { id: "roti", name: "Roti", servingSize: "1 piece (~40g)", calories: 120, protein: 3.5, carbs: 20, fat: 3.5 },
  { id: "dal", name: "Dal", servingSize: "1 cup, cooked", calories: 198, protein: 12, carbs: 33, fat: 1.6 },
  { id: "rajma", name: "Rajma", servingSize: "1 cup, cooked", calories: 225, protein: 15, carbs: 40, fat: 0.9 },
  { id: "chole", name: "Chole", servingSize: "1 cup, cooked", calories: 269, protein: 14.5, carbs: 45, fat: 4.3 },
  { id: "paneer", name: "Paneer", servingSize: "100g", calories: 265, protein: 18.3, carbs: 3.4, fat: 20.8 },
  { id: "milk", name: "Milk", servingSize: "1 cup (250ml)", calories: 149, protein: 8, carbs: 12, fat: 8 },
  { id: "curd", name: "Curd", servingSize: "1 cup (250g)", calories: 149, protein: 8.5, carbs: 11, fat: 8 },
  { id: "greek-yogurt", name: "Greek Yogurt", servingSize: "170g", calories: 100, protein: 17, carbs: 6, fat: 0.7 },
  { id: "oats", name: "Oats", servingSize: "1 cup, dry (80g)", calories: 307, protein: 11, carbs: 55, fat: 5.3 },
  { id: "banana", name: "Banana", servingSize: "1 medium", calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { id: "apple", name: "Apple", servingSize: "1 medium", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { id: "orange", name: "Orange", servingSize: "1 medium", calories: 62, protein: 1.2, carbs: 15.4, fat: 0.2 },
  { id: "peanuts", name: "Peanuts", servingSize: "30g", calories: 170, protein: 7.7, carbs: 4.6, fat: 14.7 },
  { id: "peanut-butter", name: "Peanut Butter", servingSize: "2 tbsp (32g)", calories: 188, protein: 8, carbs: 6.6, fat: 16 },
  { id: "soya-chunks", name: "Soya Chunks", servingSize: "50g, dry", calories: 173, protein: 26, carbs: 17, fat: 0.5 },
  { id: "fish", name: "Fish", servingSize: "100g, cooked", calories: 206, protein: 22, carbs: 0, fat: 12 },
  { id: "potato", name: "Potato", servingSize: "1 medium", calories: 161, protein: 4.3, carbs: 37, fat: 0.2 },
  { id: "sweet-potato", name: "Sweet Potato", servingSize: "1 medium", calories: 112, protein: 2, carbs: 26, fat: 0.1 },
  { id: "mixed-vegetables", name: "Mixed Vegetables", servingSize: "1 cup, cooked", calories: 77, protein: 3.6, carbs: 15, fat: 0.5 },
];

export const searchFoods = (query: string): FoodItem[] => {
  const q = query.trim().toLowerCase();
  if (!q) return foods;
  return foods.filter((f) => f.name.toLowerCase().includes(q));
};
