import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);

// Windows Application Control can block the native Next.js SWC binary.
// Copy the wasm build to the fallback path Next checks after a native load failure.
try {
  const nextDir = path.dirname(require.resolve("next/package.json"));
  const wasmPackage = path.dirname(
    require.resolve("@next/swc-wasm-nodejs/package.json"),
  );
  const destination = path.join(nextDir, "wasm", "@next/swc-wasm-nodejs");
  fs.mkdirSync(destination, { recursive: true });

  for (const file of fs.readdirSync(wasmPackage)) {
    const source = path.join(wasmPackage, file);
    if (!fs.statSync(source).isFile()) continue;
    fs.copyFileSync(source, path.join(destination, file));
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`SWC wasm fallback was not prepared: ${message}`);
}
