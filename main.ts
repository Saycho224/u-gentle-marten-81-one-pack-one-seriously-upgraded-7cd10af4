// Soto-Style One-Pack Upgrade — make.fun entry for
// "One Pack, One Seriously Upgraded Bowl" (u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
// Deterministic: writes the same recipe text on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Soto-Style One-Pack Upgrade
One pack chicken noodles, soto style: turmeric broth, chicken, jammy egg, sprouts, shallots.

Broth: 500 ml water, 1/2 tsp turmeric, 1 tsp ginger, 1 garlic clove, 2 tbsp coconut milk, seasoning. Protein: 80 g shredded chicken. Veg: 40 g sprouts, 40 g cabbage. Egg: 1 egg, 6.5 min, halved. Toppings: 1 tbsp bawang goreng, 1 lime wedge, 1 tsp sambal, 1 tsp kecap manis.

Cook: 1) Boil water on high; egg in 6.5 min, chill, peel, halve. 2) Medium-high: spices, seasoning; simmer 2 min. 3) Noodles in, 3 min on medium. 4) Coconut milk in, 30 sec, do not boil. 5) Bowl it; top with chicken, sprouts, cabbage, egg, shallots; lime, sambal, kecap beside.

Variations: 1) Soto Betawi: 3 tbsp coconut milk, pinch of cinnamon. 2) Dry mie goreng: drain at 3 min, toss with 1 tbsp kecap manis.

Tips: 1) Noodles cook in spiced broth, not plain water. 2) Coconut milk last; never boil, or broth turns grainy. 3) Sprouts, cabbage raw on top; eat in 10 min so noodles stay firm.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith(".txt") ? outDir.slice(0, outDir.lastIndexOf("/")) || "." : outDir;
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
