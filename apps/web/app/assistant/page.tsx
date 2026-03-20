"use client";

import { useState } from "react";

export default function AssistantPage() {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user" as const, content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // TODO: Call /api/ai endpoint with conversation history + user context
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "AI assistant coming soon. Connect your integrations to get personalized fitness advice." },
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <div className="border-b border-gray-700/50 px-6 py-4">
        <h1 className="text-2xl font-bold">AI Fitness Assistant</h1>
        <p className="text-sm text-gray-400">Ask about workouts, nutrition, recovery, or get recommendations</p>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full p-6 overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-lg mb-2">How can I help with your fitness today?</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {[
                "What should I train today?",
                "How was my sleep last night?",
                "Am I recovered enough for legs?",
                "Suggest a high-protein meal",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => setInput(q)}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm hover:border-emerald-500/50 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-md px-4 py-2 rounded-xl ${
                msg.role === "user"
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-800 border border-gray-700"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700/50 p-4">
        <div className="max-w-3xl mx-auto flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about your fitness..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleSend}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
