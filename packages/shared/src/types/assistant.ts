export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface AssistantContext {
  recentWorkouts: string[]; // summaries
  todayNutrition: string;
  sleepScore?: number;
  readinessScore?: number;
  fitnessGoal: string;
  lastWorkoutMuscleGroups: string[];
  daysSinceLastWorkout: number;
}

export interface AssistantResponse {
  message: string;
  workoutRecommendation?: {
    title: string;
    exercises: string[];
    reasoning: string;
  };
  nutritionAdvice?: {
    suggestion: string;
    macroGap: {
      calories: number;
      protein: number;
    };
  };
}
