export interface Meal {
  id: string;
  name: string;
  timestamp: string;
  items: FoodItem[];
  imageUrl?: string;
  source: "camera" | "manual";
}

export interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize?: string;
  confidence?: number; // AI confidence score (0-1) for camera-detected items
}

export interface DailyNutrition {
  date: string;
  meals: Meal[];
  totals: MacroTotals;
  targets: MacroTotals;
}

export interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodAnalysisResult {
  items: FoodItem[];
  totals: MacroTotals;
}
