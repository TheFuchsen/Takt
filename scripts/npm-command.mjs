import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

/** npm and pnpm agree on the flags these scripts use, except that pnpm's `pack` has no
 * `--ignore-scripts` and takes the same setting as a config value instead. */
function adaptToPnpm(args, cli) {
	if (!/pnpm/i.test(cli) || args[0] !== "pack") return args;
	return args.map((arg) => (arg === "--ignore-scripts" ? "--config.ignore-scripts=true" : arg));
}

export function execNpmSync(args, options = {}) {
	if (process.platform !== "win32") return execFileSync("npm", args, options);
	const npmCli = process.env.npm_execpath;
	if (!npmCli) throw new Error("Cannot locate npm on Windows. Run this command through its npm script.");
	if (!existsSync(npmCli)) throw new Error(`Cannot locate the npm CLI: ${npmCli}`);
	return execFileSync(process.execPath, [npmCli, ...adaptToPnpm(args, npmCli)], options);
}
