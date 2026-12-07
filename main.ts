// AI Video Formula for Animation — entry program (Node 22, stdlib only).
// Writes the compact formula to /output/entry.txt.
// The text is 945 characters; the gate allows 1-1000. Deterministic: same
// bytes on every run, no network, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "CHARACTER: sheet (species, size, colours, eyes, clothes, mark) + three-view reference; same seed always. Each scene prompt = same block verbatim + one action. " +
  "SOUND: one voice per character; voice first, cut by sentence, picture follows voice; each scene lists bed, SFX, music. " +
  "QUALITY: 9:16, 720x1280, 24fps, 60s; named style every prompt; slow moves; never stretch; pillarbox on blur; strip baked-in subs, burn own. " +
  "WORKFLOW: script (one sentence/beat, hook/scene) > storyboard > voiceover > generate (block+seed+reference) > ffmpeg assemble, trim to voice > subs (spoken sentence only) > QA (60s +/-2s; volume/5s; frame/10s: deformation, bleed, typos, sync) > backup daily. " +
  "MILO S1: rain walk, lantern unlit, rain only. S2: lantern lights gold, rain to sparkles, piano+chime. S3: shares light, umbrella. Only light changes. " +
  "CARRY: block, reference, seed, voice carried, never remade; check last frame vs sheet; regen drifters from same block.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
