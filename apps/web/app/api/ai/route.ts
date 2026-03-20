import { NextRequest, NextResponse } from "next/server";
import type { AIProvider, ChatMessage } from "@fitelligence/ai";

// POST /api/ai - Chat with AI fitness assistant
export async function POST(request: NextRequest) {
  const { messages, provider = "claude" } = (await request.json()) as {
    messages: ChatMessage[];
    provider?: AIProvider;
  };

  // TODO: Implement AI provider routing
  // 1. Fetch user context (recent workouts, sleep data, nutrition)
  // 2. Build system prompt with user's fitness profile
  // 3. Route to selected AI provider (Claude, GPT, or open-source)
  // 4. Stream response back

  return NextResponse.json({
    message: "AI endpoint ready. Configure API keys to enable.",
    provider,
    messageCount: messages.length,
  });
}
