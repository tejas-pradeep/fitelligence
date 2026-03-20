export interface Workout {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  exercises: Exercise[];
  source: "hevy" | "manual" | "apple_health";
  notes?: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: ExerciseSet[];
}

export interface ExerciseSet {
  reps?: number;
  weight?: number;
  weightUnit: "kg" | "lbs";
  duration?: number; // seconds, for timed exercises
  distance?: number; // meters, for cardio
  rpe?: number; // Rate of Perceived Exertion (1-10)
}

export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "legs"
  | "glutes"
  | "core"
  | "cardio"
  | "full_body";

export interface WorkoutRecommendation {
  title: string;
  description: string;
  exercises: RecommendedExercise[];
  estimatedDuration: number; // minutes
  difficulty: "easy" | "moderate" | "hard";
  reasoning: string; // AI explanation of why this workout
}

export interface RecommendedExercise {
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: string; // e.g., "8-12" or "30s"
  restSeconds: number;
}
