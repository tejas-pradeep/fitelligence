import type { ChatMessage } from "@fitelligence/shared";

export type AIProvider = "claude" | "gpt" | "llama" | "mistral";

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
  baseUrl?: string; // For self-hosted open-source models
  temperature?: number;
  maxTokens?: number;
}

export interface AIResponse {
  content: string;
  provider: AIProvider;
  model: string;
  usage?: {
    inputTokens: number;
    outputTokens: number;
  };
}

export interface AIClient {
  chat(messages: ChatMessage[], systemPrompt?: string): Promise<AIResponse>;
  analyzeImage(imageBase64: string, prompt: string): Promise<AIResponse>;
}

// Provider-specific model defaults
export const DEFAULT_MODELS: Record<AIProvider, string> = {
  claude: "claude-sonnet-4-20250514",
  gpt: "gpt-4o",
  llama: "meta-llama/llama-3.1-70b-instruct",
  mistral: "mistral-large-latest",
};
