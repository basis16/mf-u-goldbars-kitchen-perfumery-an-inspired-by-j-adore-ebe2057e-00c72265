import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Golden Pear Jasmine — Kitchen Perfume (10 ml)

Bright, floral, warm original blend inspired by J'adore's public notes; use fragrance oils.

Top (sparkling fruit/floral): bergamot 2 drops, mandarin 2, pear 2, melon 1, peach 1, magnolia 1.
Heart (lush white flowers): jasmine 6, tuberose 4, rose 3, lily-of-the-valley 2, freesia 1, orchid 1, plum 1, violet 1.
Base (warm skin finish): musk 6, vanilla 3, cedar 2, blackberry 1.
Carrier: perfumer's alcohol 8 ml (about 160 drops). Total fragrance: 40 drops.

Method: Add base oils to a clean 10 ml bottle, then heart oils, swirling gently. Add top oils, then alcohol; cap, shake 20 seconds. Macerate in a dark cupboard 2 weeks, shaking daily, then rest 1 day.

Patch-test one spray inside your elbow and wait 24 hours; stop if irritated. Beginner tip: label the date and keep away from heat.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  // Local runs may not be able to create /output; stdout still carries the entry.
}

console.log(entry);
