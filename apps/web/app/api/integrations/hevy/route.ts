import { NextRequest, NextResponse } from "next/server";

// GET /api/integrations/hevy - Fetch workout data from Hevy
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit") || "10";

  // TODO: Implement Hevy API integration
  // API Base: https://api.hevyapp.com/v1
  // Endpoints:
  //   - /workouts - List workouts
  //   - /workouts/:id - Get workout details
  //   - /exercises - List exercises
  //   - /exercise_templates - Exercise templates
  //   - /routines - Workout routines
  // Auth: API key via x-api-key header

  return NextResponse.json({
    status: "not_connected",
    limit,
    message: "Set HEVY_API_KEY in environment to connect.",
  });
}
