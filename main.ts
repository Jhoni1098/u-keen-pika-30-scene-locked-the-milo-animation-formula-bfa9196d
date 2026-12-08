import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula
// Writes the studio-ready formula to /output/entry.txt (gate: 1-1000 chars).

const FORMULA = `MILO FORMULA - Scene-Locked Rain Lantern
TEMPLATE (verbatim each shot; swap only [SCENE]/[ACTION]/[CAMERA]): "Milo, small orange tabby, amber eyes, cream belly, faded red scarf, same design every shot. [SCENE]. [ACTION]. [CAMERA]. Rain falls; paper lantern glows gold. 16:9, 24fps, seed 7701."
LOCKS: one reference still + seed 7701 + the cat sentence above, verbatim, every prompt. Sound: rain -18dB + lantern hum 220Hz -24dB, every scene; piano motif (C major, 72bpm) in 1, 3, 5; Milo's voice soft, young, one take; no other music.
CHAIN: Midjourney v6 (stylize 250) stills > Runway Gen-4 (5s, motion 5) > Topaz 2x (denoise 30) > Resolve Rec.709 teal/orange grade.
SCENES: 1 rainy street, Milo finds the lantern; 2 alley, lantern flickers; 3 bridge, rain thickens; 4 rooftop, lantern lights the street; 5 dawn, rain stops, glow remains, Milo sleeps.
QC: match each shot to the reference still - eyes, scarf, glow; reject drift. Lantern gold +8 saturation; Milo's orange brightest in frame.`;

if (FORMULA.length === 0 || FORMULA.length > 1000) {
  throw new Error(`entry length ${FORMULA.length} outside gate 1-1000`);
}

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "./output";
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
console.log(`wrote ${outDir}/entry.txt (${FORMULA.length} chars)`);
