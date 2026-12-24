import { openAICompletionsApi } from "../api/openai-completions.lazy.ts";
import { envApiKeyAuth } from "../auth/helpers.ts";
import { createProvider, type Provider } from "../models.ts";
import { LOCAL_CHAT_MODELS } from "./catalog.ts";

/**
 * The one provider Takt ships, an OpenAI-compatible /v1/chat/completions endpoint on the
 * local network. Third-party services arrive through pi.registerProvider() the way any
 * extension registers one, and the llama.cpp presets arrive through their own builtin.
 */
export function localProvider(): Provider<"openai-completions"> {
	return createProvider<"openai-completions">({
		id: "local",
		name: "Local server",
		baseUrl: "http://127.0.0.1:8080/v1",
		auth: { apiKey: envApiKeyAuth("Local server API key", ["TAKT_LOCAL_API_KEY"]) },
		models: Object.values(LOCAL_CHAT_MODELS),
		api: openAICompletionsApi(),
	});
}
