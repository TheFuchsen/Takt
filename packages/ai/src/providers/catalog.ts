import type { Api, ClassifierModel, ImageModel, Model } from "../types.ts";

/**
 * The catalog Takt ships, hand-authored and tracked. Upstream generated theirs by fetching
 * models.dev, OpenRouter, the Vercel gateway, NVIDIA and the Radius gateway at build time, which
 * made the build non-hermetic and the vendor a build dependency (QMEM, B-2 2026-12-18). Local-only
 * is the ruling, so this file is the whole catalog and nothing is fetched to produce it.
 *
 * Addresses never live here. A rule of this repository is that the tracked tree carries no network
 * address of Angel's machines, so each entry keeps a loopback default and the real host comes from
 * ~/.takt/agent/models.json or from the endpoint the user logs into.
 */
export const LOCAL_CHAT_MODELS = {
	"qwen3.8-flash-next": {
		id: "qwen3.8-flash-next",
		name: "Qwen 3.8 Flash Next",
		api: "openai-completions",
		provider: "local",
		baseUrl: "http://127.0.0.1:8080/v1",
		input: ["text", "image"],
		cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
		contextWindow: 524288,
		maxTokens: 32768,
		reasoning: true,
	},
	"qwen4-35b": {
		id: "qwen4-35b",
		name: "Qwen 4 35B A3B",
		api: "openai-completions",
		provider: "local",
		baseUrl: "http://127.0.0.1:8086/v1",
		input: ["text"],
		cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
		contextWindow: 393216,
		maxTokens: 16384,
		reasoning: true,
	},
} satisfies Record<string, Model<"openai-completions">>;

export const MODELS: Record<string, Record<string, Model<Api>>> = {
	local: LOCAL_CHAT_MODELS,
};

/** No image or classifier endpoint ships with the local catalog. */
export const IMAGE_MODELS: Record<string, Record<string, ImageModel<never>>> = {};
export const CLASSIFIER_MODELS: Record<string, Record<string, ClassifierModel<never>>> = {};

/** The catalog is a file in git, so its freshness is the commit's, not a fetch's. */
export const MODEL_CATALOG_GENERATED_AT = "2026-12-18T00:00:00.000Z";
