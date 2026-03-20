import { NextResponse } from "next/server";

// GET /api/integrations/apple-health - Apple Health data endpoint
// Note: Apple Health data is only accessible from the iOS app via HealthKit.
// This endpoint receives synced data from the mobile app.
export async function GET() {
  return NextResponse.json({
    status: "not_connected",
    message: "Apple Health data is synced from the Fitelligence iOS app.",
    availableMetrics: [
      "steps",
      "activeEnergyBurned",
      "heartRate",
      "restingHeartRate",
      "heartRateVariability",
      "vo2Max",
      "bodyMass",
      "bodyFatPercentage",
      "workouts",
    ],
  });
}

// POST /api/integrations/apple-health - Receive synced data from iOS app
export async function POST() {
  // TODO: Receive and store Apple Health data from mobile app
  return NextResponse.json({ status: "ok" });
}
