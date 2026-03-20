import { NextRequest, NextResponse } from "next/server";

// GET /api/integrations/calendar - Fetch calendar events
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get("provider") || "google";

  // TODO: Implement calendar integration
  // Supported providers:
  //   - Google Calendar (OAuth2 + Google Calendar API v3)
  //   - Apple Calendar (via iOS app CalendarKit)
  // Features:
  //   - Find free time slots for workout scheduling
  //   - Auto-create workout events
  //   - Conflict detection

  return NextResponse.json({
    status: "not_connected",
    provider,
    message: "Connect a calendar provider to enable workout scheduling.",
  });
}
