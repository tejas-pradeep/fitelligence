// Oura Ring types
export interface OuraReadiness {
  date: string;
  score: number;
  temperatureDeviation: number;
  activityBalance: number;
  bodyTemperature: number;
  hrvBalance: number;
  restingHeartRate: number;
}

export interface OuraSleep {
  date: string;
  score: number;
  totalSleep: number; // seconds
  remSleep: number;
  deepSleep: number;
  lightSleep: number;
  efficiency: number;
  latency: number;
  restfulness: number;
}

export interface OuraActivity {
  date: string;
  score: number;
  activeCalories: number;
  steps: number;
  totalCalories: number;
  targetCalories: number;
}

// Apple Health types
export interface HealthMetrics {
  steps: number;
  activeEnergyBurned: number;
  heartRate: HeartRateReading[];
  restingHeartRate: number;
  heartRateVariability: number;
  vo2Max?: number;
  bodyMass?: number;
  bodyFatPercentage?: number;
}

export interface HeartRateReading {
  timestamp: string;
  bpm: number;
}

// Hevy types
export interface HevyWorkout {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  exercises: HevyExercise[];
  volumeKg: number;
}

export interface HevyExercise {
  id: string;
  title: string;
  exerciseTemplateId: string;
  sets: HevySet[];
}

export interface HevySet {
  type: "normal" | "warmup" | "dropset" | "failure";
  weightKg?: number;
  reps?: number;
  durationSeconds?: number;
  distanceMeters?: number;
}

// Integration connection status
export interface IntegrationStatus {
  provider: "oura" | "apple_health" | "hevy" | "google_calendar" | "apple_calendar";
  connected: boolean;
  lastSynced?: string;
  error?: string;
}
