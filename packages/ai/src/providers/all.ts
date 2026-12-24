import { type CreateModelsOptions, createModels, type MutableModels, type Provider } from "../models.ts";
import type { AnyModel, Api, ClassifierModel, ImageModel, Model } from "../types.ts";
import { MODEL_CATALOG_GENERATED_AT, MODELS } from "./catalog.ts";
import { localProvider } from "./local.ts";

/** The providers this build ships. Local-only is the ruling, so there is one. */
export type BuiltinProvider = keyof typeof MODELS;

type BuiltinChatModelId<TProvider extends BuiltinProvider> = keyof (typeof MODELS)[TProvider];

function chatCatalog(): Record<string, Record<string, Model<Api>>> {
	return MODELS as unknown as Record<string, Record<string, Model<Api>>>;
}

export function getBuiltinModel<TProvider extends BuiltinProvider, TModelId extends BuiltinChatModelId<TProvider>>(
	provider: TProvider,
	modelId: TModelId,
): Model<"openai-completions"> {
	return chatCatalog()[provider as string]![modelId as string] as Model<"openai-completions">;
}

export function getBuiltinModels<TProvider extends BuiltinProvider>(
	provider: TProvider,
): Model<"openai-completions">[] {
	return Object.values(chatCatalog()[provider as string] ?? {}) as Model<"openai-completions">[];
}

export function getBuiltinImageModels(): ImageModel<never>[] {
	return [];
}

export function getBuiltinClassifierModels(): ClassifierModel<never>[] {
	return [];
}

export function getAllBuiltinModels<TProvider extends BuiltinProvider>(provider: TProvider): AnyModel[] {
	return [...getBuiltinModels(provider)];
}

export function getBuiltinProviders(): BuiltinProvider[] {
	return Object.keys(MODELS) as BuiltinProvider[];
}

/** The catalog is a tracked file, so its freshness is a constant and not a fetch stamp. */
export function getBuiltinModelDataGeneratedAt(): number | undefined {
	const generatedAt = Date.parse(MODEL_CATALOG_GENERATED_AT);
	return Number.isNaN(generatedAt) ? undefined : generatedAt;
}

export function builtinProviders(): Provider[] {
	return [localProvider()];
}

export function builtinModels(options?: CreateModelsOptions): MutableModels {
	const models = createModels(options);
	for (const provider of builtinProviders()) {
		models.setProvider(provider);
	}
	return models;
}
