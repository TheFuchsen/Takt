import type { ModelsRefreshResult } from "@earendil-works/pi-ai";

/**
 * The catalog of a Takt session is local: the tracked model list, `~/.takt/agent/models.json`,
 * and whatever a configured endpoint reports when it is asked. There is no vendor catalog
 * service to refresh against (AGENTS: nothing phones home), so the interactive refresh action
 * answers immediately and the callers re-read their own snapshots, which is what they did with
 * the result anyway. The parameters stay so the call sites read as a refresh of this session's
 * runtime rather than as a no-op the reader has to decode.
 */
export function refreshModelCatalogs(
	_allowNetworkCheck?: unknown,
	_signal?: AbortSignal,
): Promise<ModelsRefreshResult> {
	return Promise.resolve({ aborted: false, errors: new Map<string, Error>() });
}
