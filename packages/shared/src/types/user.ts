export interface UserProfile {
  id: string;
  name: string;
  email: string;
  fitnessGoal: FitnessGoal;
  calorieTarget: number;
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
  createdAt: string;
  updatedAt: string;
}

export type FitnessGoal =
  | "lose_weight"
  | "build_muscle"
  | "maintain"
  | "improve_endurance"
  | "general_fitness";

export interface UserPreferences {
  aiProvider: "claude" | "gpt" | "llama" | "mistral";
  units: "imperial" | "metric";
  darkMode: boolean;
  notificationsEnabled: boolean;
}
