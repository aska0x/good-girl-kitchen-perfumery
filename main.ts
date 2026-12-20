// Good Girl, Inspired — a 30g kitchen perfumery recipe.
// Writes one recipe (<= 1000 characters) to /output/entry.txt.
// Built only from the public Good Girl notes: almond, coffee, tuberose,
// jasmine sambac, tonka bean, cacao and vanilla. The perfumer's alcohol
// is the carrier, not a scent note.
//
// Formula design (grams, 0.1g kitchen scale):
//   scent oils 6.0g + carrier 24.0g = 30.0g batch at 20%.
//   Tuberose leads the floral heart (1.1g), vanilla the sweet base
//   (1.0g); almond and jasmine sambac sit just under them (0.9g each);
//   tonka warms the base (0.8g); coffee (0.7g) and cacao (0.6g) stay
//   below the florals so the middle reads roasted, not bitter.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Good Girl, Inspired — 30g kitchen batch (20% scent oils)",
  "Use cosmetic perfume oils, not food flavouring. Weigh (0.1g scale) into a glass bottle: almond 0.9g, coffee 0.7g, tuberose 1.1g, jasmine sambac 0.9g, tonka bean 0.8g, cacao 0.6g, vanilla 1.0g (=6.0g), then perfumer's alcohol 24.0g (carrier, not a note; total 30.0g).",
  "1) Add tonka, vanilla, cacao, almond first; swirl to blend. 2) Add coffee, then tuberose and jasmine sambac last so the florals stay bright. 3) Pour in half the alcohol, swirl, add the rest, cap, label with the date. Keep away from flame.",
  "Macerate 4 weeks in a cool, dark cupboard: shake daily in week 1, then weekly. Smell at week 2 — coffee and almond should open, tuberose and jasmine form the heart, vanilla, tonka and cacao linger. If coffee shouts, next batch use 0.2g less coffee, 0.2g more vanilla.",
  "Patch test first: 1 drop inside the elbow, wait 24 hours; do not use if it itches, burns or reddens; keep off broken skin and away from eyes.",
];

const recipe = lines.join("\n");

// Gate guard: the scorer accepts 1..1000 UTF-8 characters, not blank.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000 || recipe.trim().length === 0) {
  throw new Error(`recipe is ${chars} characters, outside the 1..1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
