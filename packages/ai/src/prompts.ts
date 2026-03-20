import type { AssistantContext } from "@fitelligence/shared";

export const FITNESS_SYSTEM_PROMPT = `You are Fitelligence, an AI fitness assistant. You help users optimize their fitness journey by analyzing their workout history, sleep/recovery data, nutrition, and overall wellness metrics.

Your capabilities:
- Recommend workouts based on recovery status, training history, and goals
- Analyze nutrition and suggest improvements
- Interpret sleep and readiness scores from Oura Ring
- Help plan training schedules around the user's calendar
- Provide evidence-based fitness advice

Guidelines:
- Be concise and actionable in your responses
- Always consider the user's recovery status before recommending intense workouts
- Suggest deload weeks when training volume has been consistently high
- Factor in sleep quality when making recommendations
- Never provide medical advice - recommend consulting a healthcare professional when appropriate
- Use the user's preferred units (imperial/metric)
- Reference specific data points when available (e.g., "Your readiness score is 85, so...")`;

export function buildUserContext(context: AssistantContext): string {
  const parts: string[] = [];

  parts.push(`Fitness Goal: ${context.fitnessGoal}`);
  parts.push(`Days since last workout: ${context.daysSinceLastWorkout}`);

  if (context.lastWorkoutMuscleGroups.length > 0) {
    parts.push(`Last workout targeted: ${context.lastWorkoutMuscleGroups.join(", ")}`);
  }

  if (context.readinessScore !== undefined) {
    parts.push(`Today's Oura readiness score: ${context.readinessScore}/100`);
  }

  if (context.sleepScore !== undefined) {
    parts.push(`Last night's sleep score: ${context.sleepScore}/100`);
  }

  if (context.todayNutrition) {
    parts.push(`Today's nutrition: ${context.todayNutrition}`);
  }

  if (context.recentWorkouts.length > 0) {
    parts.push(`Recent workouts:\n${context.recentWorkouts.map((w) => `  - ${w}`).join("\n")}`);
  }

  return `\n\nUser Context:\n${parts.join("\n")}`;
}
