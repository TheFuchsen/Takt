export function areExperimentalFeaturesEnabled(): boolean {
	return process.env.TAKT_EXPERIMENTAL === "1";
}
