import { NextRequest, NextResponse } from "next/server";

// GET /api/integrations/oura - Fetch Oura Ring data
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const dataType = searchParams.get("type") || "daily_readiness";

  // TODO: Implement Oura API v2 integration
  // API Base: https://api.ouraring.com/v2
  // Endpoints:
  //   - /usercollection/daily_readiness
  //   - /usercollection/daily_sleep
  //   - /usercollection/daily_activity
  //   - /usercollection/heartrate
  // Auth: Bearer token (Personal Access Token or OAuth2)

  return NextResponse.json({
    status: "not_connected",
    dataType,
    message: "Set OURA_ACCESS_TOKEN in environment to connect.",
  });
}
