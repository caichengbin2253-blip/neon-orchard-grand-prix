// Neon Orchard Grand Prix — make.fun entry point (Node 22, stdlib only).
// Copies the static game (game/) and its screenshots (screenshots/) into
// the output directory and writes dossier.json with the vendored
// make.fun library, exactly as the kit requires. No network, no deps.
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
console.log("Neon Orchard Grand Prix: copied game/ and screenshots/ to " + out);

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a dossier text budget. Refusals are reported plainly
// so a local run shows exactly what to fix before submitting.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log("Neon Orchard Grand Prix: wrote dossier.json (" + dossier.length + " bytes)");
  console.log("Open game/index.html in desktop Chrome to play: 8 karts, 3 laps,");
  console.log("item crates, drift boosts, keyboard + mouse, fully offline.");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: dossier refused: " + err.message);
    console.error("Fix the item above, re-run locally, then submit.");
    process.exitCode = 1;
  } else {
    throw err;
  }
}
