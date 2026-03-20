import type { ChatMessage } from "@fitelligence/shared";
import type { AIClient, AIConfig, AIProvider, AIResponse } from "./types";
import { DEFAULT_MODELS } from "./types";

export function createAIClient(config: AIConfig): AIClient {
  const model = config.model || DEFAULT_MODELS[config.provider];

  return {
    async chat(messages: ChatMessage[], systemPrompt?: string): Promise<AIResponse> {
      switch (config.provider) {
        case "claude":
          return callClaude(config, model, messages, systemPrompt);
        case "gpt":
          return callGPT(config, model, messages, systemPrompt);
        case "llama":
        case "mistral":
          return callOpenAICompatible(config, model, messages, systemPrompt);
        default:
          throw new Error(`Unsupported AI provider: ${config.provider}`);
      }
    },

    async analyzeImage(imageBase64: string, prompt: string): Promise<AIResponse> {
      // Vision-capable models for food analysis
      // Claude and GPT-4o both support vision natively
      const visionMessage: ChatMessage = {
        role: "user",
        content: `[Image attached]\n\n${prompt}`,
      };

      // TODO: Add proper multimodal message format per provider
      return this.chat([visionMessage]);
    },
  };
}

async function callClaude(
  config: AIConfig,
  model: string,
  messages: ChatMessage[],
  systemPrompt?: string,
): Promise<AIResponse> {
  // Anthropic Messages API
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: config.maxTokens || 1024,
      temperature: config.temperature ?? 0.7,
      system: systemPrompt,
      messages: messages.filter((m) => m.role !== "system").map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  const data = await response.json();
  return {
    content: data.content?.[0]?.text || "",
    provider: "claude",
    model,
    usage: data.usage
      ? { inputTokens: data.usage.input_tokens, outputTokens: data.usage.output_tokens }
      : undefined,
  };
}

async function callGPT(
  config: AIConfig,
  model: string,
  messages: ChatMessage[],
  systemPrompt?: string,
): Promise<AIResponse> {
  // OpenAI Chat Completions API
  const allMessages = systemPrompt
    ? [{ role: "system" as const, content: systemPrompt }, ...messages]
    : messages;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: config.temperature ?? 0.7,
      max_tokens: config.maxTokens || 1024,
      messages: allMessages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });

  const data = await response.json();
  return {
    content: data.choices?.[0]?.message?.content || "",
    provider: "gpt",
    model,
    usage: data.usage
      ? { inputTokens: data.usage.prompt_tokens, outputTokens: data.usage.completion_tokens }
      : undefined,
  };
}

async function callOpenAICompatible(
  config: AIConfig,
  model: string,
  messages: ChatMessage[],
  systemPrompt?: string,
): Promise<AIResponse> {
  // OpenAI-compatible API (works with vLLM, Ollama, Together AI, etc.)
  const baseUrl = config.baseUrl || "https://api.together.xyz/v1";
  const allMessages = systemPrompt
    ? [{ role: "system" as const, content: systemPrompt }, ...messages]
    : messages;

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: config.temperature ?? 0.7,
      max_tokens: config.maxTokens || 1024,
      messages: allMessages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });

  const data = await response.json();
  return {
    content: data.choices?.[0]?.message?.content || "",
    provider: config.provider,
    model,
    usage: data.usage
      ? { inputTokens: data.usage.prompt_tokens, outputTokens: data.usage.completion_tokens }
      : undefined,
  };
}
