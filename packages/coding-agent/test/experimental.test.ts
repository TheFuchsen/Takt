import { afterEach, describe, expect, it } from "vitest";
import { areExperimentalFeaturesEnabled } from "../src/core/experimental.ts";

describe("areExperimentalFeaturesEnabled", () => {
	const originalPiExperimental = process.env.TAKT_EXPERIMENTAL;

	afterEach(() => {
		if (originalPiExperimental === undefined) {
			delete process.env.TAKT_EXPERIMENTAL;
		} else {
			process.env.TAKT_EXPERIMENTAL = originalPiExperimental;
		}
	});

	it("returns false when TAKT_EXPERIMENTAL is unset", () => {
		delete process.env.TAKT_EXPERIMENTAL;

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns false when TAKT_EXPERIMENTAL is empty", () => {
		process.env.TAKT_EXPERIMENTAL = "";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns true when TAKT_EXPERIMENTAL is set to 1", () => {
		process.env.TAKT_EXPERIMENTAL = "1";

		expect(areExperimentalFeaturesEnabled()).toBe(true);
	});

	it("returns false when TAKT_EXPERIMENTAL is set to 0", () => {
		process.env.TAKT_EXPERIMENTAL = "0";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});

	it("returns false when TAKT_EXPERIMENTAL is set to a non-1 value", () => {
		process.env.TAKT_EXPERIMENTAL = "true";

		expect(areExperimentalFeaturesEnabled()).toBe(false);
	});
});
