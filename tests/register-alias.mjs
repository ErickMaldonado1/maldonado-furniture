import { registerHooks } from "node:module";
import { existsSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (context.parentURL?.includes("node_modules")) {
      return nextResolve(specifier, context);
    }

    let resolvedPath = null;
    if (specifier.startsWith("@/")) {
      resolvedPath = path.join(rootDir, "src", specifier.slice(2));
    } else if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentPath = fileURLToPath(context.parentURL);
      const parentDir = context.parentURL.endsWith("/")
        ? parentPath
        : path.dirname(parentPath);
      resolvedPath = path.resolve(parentDir, specifier);
    }

    if (resolvedPath) {
      if (existsSync(resolvedPath) && statSync(resolvedPath).isFile()) {
        return nextResolve(pathToFileURL(resolvedPath).href, context);
      }
      for (const ext of [".ts", ".tsx", "/index.ts", "/index.tsx"]) {
        if (existsSync(resolvedPath + ext)) {
          return nextResolve(pathToFileURL(resolvedPath + ext).href, context);
        }
      }
    }

    return nextResolve(specifier, context);
  },
});
