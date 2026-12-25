import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

/** pnpm's `pack` takes the script-skipping setting as a config value, npm as a flag. */
function adaptToPnpm(args, cli) {
	if (!/pnpm/i.test(cli) || args[0] !== "pack") return args;
	return args.map((arg) => (arg === "--ignore-scripts" ? "--config.ignore-scripts=true" : arg));
}

export function execNpmSync(args, options = {}) {
	if (process.platform !== "win32") return execFileSync("npm", args, options);
	const npmCli = process.env.npm_execpath;
	if (!npmCli) throw new Error("Cannot locate npm on Windows. Run this command through its npm script.");
	if (!existsSync(npmCli)) throw new Error(`Cannot locate the npm CLI: ${npmCli}`);
	const cliArgs = adaptToPnpm(args, npmCli);
	// node can run a JavaScript CLI, a native binary has to be exec'd directly.
	if (/\.(c|m)?js$/i.test(npmCli)) return execFileSync(process.execPath, [npmCli, ...cliArgs], options);
	return execFileSync(npmCli, cliArgs, options);
}
