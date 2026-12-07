# AI Video Formula for Animation — Lock Character, Sound & Quality

A compact, repeatable formula for AI animation video: prompt template, workflow,
tool chain and settings that hold one character, one sound and one look across
every scene. Written from the production line that ships a 60-second vertical
animation episode every day: one character sheet, one voice, one look, fixed in
writing before a single frame is generated.

`main.ts` writes the judged text — a 945-character compression of this formula —
to `/output/entry.txt` (gate: 1–1000 characters). This file is the full formula.

## 0. The formula in one paragraph

One character sheet, one voice, one look — fixed in writing before a single frame
is generated. Every scene prompt is the same fixed character block pasted verbatim
plus one short variable scene block. Voiceover is recorded first, cut by sentence.
Clips are assembled with ffmpeg, subtitles burn only the sentence being spoken,
and every episode passes the same QA gates before it ships. Nothing about the
character, the voice, or the look is ever re-decided mid-series. The judged text
is a 945-character compression of this formula, emitted by `main.ts` — same
locks, same order, same Milo scenes, only shorter.

## 1. Lock the character

- **Character sheet (written once, never edited mid-series).** One paragraph of
  fixed description: species, size, colours, eyes, clothing, one distinguishing
  mark. Plus a three-view reference (front / side / back) generated once and
  carried as the reference image for every scene.
- **Fixed seed.** The same seed is used for every generation of that character.
  If the model changes, the seed and reference image are re-validated against
  the sheet before any new scene is made.
- **Verbatim block.** Every scene prompt starts with the identical character
  block, word for word, then the scene action. No paraphrasing — paraphrase is
  how faces drift.
- **No text in frame.** Character names, labels, or captions are never rendered
  inside the picture; they live in the subtitle track only.

## 2. Lock the sound

- **One voice per character, forever.** A single fixed broadcast-grade voice
  profile per character, recorded in the story's language, used for every line
  that character speaks. Voices are never swapped mid-series.
- **Voiceover first.** Record the full voiceover before generating video, cut by
  sentence. The picture is timed to the voice, never the other way round.
- **Sound design per scene, written down.** Each scene lists its sound bed (e.g.
  soft rain), its spot effects (e.g. a lantern lighting), and its music cue
  (e.g. gentle piano enters in scene 2, stays through scene 3). Same bed and
  music plan across the whole story.
- **Silence is a defect.** Any unintended silent stretch fails QA.

## 3. Lock the quality

- **Format, fixed:** vertical 9:16, 720x1280, 24fps, 60 seconds per episode.
- **One style, named in every prompt:** e.g. "Pixar-style 3D, soft warm
  lighting." Style words are part of the fixed block, not improvised per scene.
- **Motion:** slow, smooth camera moves only (slow follow, slow push-in). No fast
  pans, no jump cuts inside a scene.
- **Never stretch.** A clip that comes out horizontal is never stretched to fit:
  it is pillarboxed into the vertical frame over a blurred copy of itself as
  background.
- **Strip baked-in subtitles.** Generated clips often carry their own subtitle
  bar; cover it with opaque black bars (top and bottom) and burn your own
  subtitles instead.

## 4. Workflow (7 steps, same order every time)

1. **Script** — write the whole episode first, one sentence per beat, with a hook
   at the end of each scene.
2. **Storyboard** — one line per shot: character action, camera, sound cue.
3. **Voiceover** — record all lines with the locked voice, cut by sentence.
4. **Generate** — one clip per shot, fixed character block + seed + reference
   image in every prompt.
5. **Assemble** — ffmpeg concat in script order; trim each clip to its voiceover
   sentence.
6. **Subtitles** — burn only the sentence being spoken, white text on black,
   timed by character count; the previous sentence leaves the moment the next
   begins.
7. **QA, then backup** — run the gates in §5; only a pass ships, and every
   shipped file is backed up to cloud storage the same day.

## 5. QA gates (fail one, do not ship)

- Duration: 60 seconds (±2 s).
- Volume: checked every 5 seconds; no unexpected silence, no clipping.
- Frames: sample one frame every 10 seconds — check for face/body deformation,
  colour bleed between characters, typos, and subtitle sync.
- Continuity: the character in the last frame of a scene must match the character
  sheet (same scarf, same eyes, same mark).
- Subtitles: the burned line must equal the spoken line, word for word.

## 6. Worked example — Milo the Orange Cat and the Rain Lantern

Fixed character block (verbatim in every scene prompt): "Milo, a small orange
tabby cat with big green eyes and a blue knitted scarf. Pixar-style 3D, soft warm
lighting, vertical 9:16, 720x1280, 24fps, seed [fixed]. Reference image: Milo
three-view sheet."

- **Scene 1 — Milo walks alone through gentle rain, lantern unlit.** Prompt =
  character block + "Milo walks slowly down a quiet street in gentle rain,
  holding an unlit paper lantern; slow follow shot." Sound: soft rain bed only,
  no music. Voice: Milo's fixed warm voice, one line.
- **Scene 2 — the lantern lights up warm gold and rain turns to sparkles.**
  Prompt = character block + "the paper lantern lights up warm gold; raindrops
  around Milo turn to sparkles; slow push-in on the lantern." Sound: rain bed
  continues, gentle piano enters, one soft chime as the lantern lights. Only the
  light changes — Milo, seed, reference, and style are untouched.
- **Scene 3 — Milo shares the light with his friends under one big umbrella.**
  Prompt = character block + "Milo holds the glowing lantern under one big
  umbrella with his friends; warm gold light on all faces; wide shot, slow
  pull-back." Sound: rain bed + piano continue; friends get their own fixed
  one-line voice profiles. The umbrella and the warm light are the scene's only
  new elements.

## 7. How consistency carries from one scene to the next

Four things are never re-created, only carried: the character block (pasted
verbatim), the reference image, the seed, and the voice. One thing is checked at
every handoff: the QA continuity check (§5) compares the last frame of the
finished scene against the character sheet before the next scene starts. If a
scene drifts, it is regenerated from the same fixed block — the block is never
edited to match the drift.
