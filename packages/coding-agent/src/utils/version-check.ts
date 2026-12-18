/**
 * Takt has no update channel. The fork runs from source, its versions are ours to cut, and
 * asking a registry whether somebody published a newer build is exactly the outbound call
 * AGENTS forbids. The version comparison helpers stay because they are pure and used when a
 * user installs an extension package by hand; the network half answers "unknown" and never
 * opens a socket.
 */
export interface LatestPiRelease {
	version: string;
	packageName?: string;
	note?: string;
}

export function formatVersionCheckError(error: unknown): string {
	return error instanceof Error ? error.message : String(error);
}

export function comparePackageVersions(leftVersion: string, rightVersion: string): number | undefined {
	const parse = (value: string): number[] | undefined => {
		const match = /^(\d+)\.(\d+)\.(\d+)/.exec(value);
		return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : undefined;
	};
	const left = parse(leftVersion);
	const right = parse(rightVersion);
	if (!left || !right) return undefined;
	for (let index = 0; index < 3; index++) {
		const delta = (left[index] ?? 0) - (right[index] ?? 0);
		if (delta !== 0) return delta;
	}
	return 0;
}

export function isNewerPackageVersion(candidateVersion: string, currentVersion: string): boolean {
	const delta = comparePackageVersions(candidateVersion, currentVersion);
	return delta !== undefined && delta > 0;
}

export function getLatestPiRelease(): Promise<LatestPiRelease | undefined> {
	return Promise.resolve(undefined);
}

export function getLatestPiVersion(): Promise<string | undefined> {
	return Promise.resolve(undefined);
}

export function checkForNewPiVersion(): Promise<LatestPiRelease | undefined> {
	return Promise.resolve(undefined);
}
