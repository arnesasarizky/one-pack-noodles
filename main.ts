import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `ONE PACK, SERIOUSLY UPGRADED
Broth: 400ml water, seasoning sachet, 1 tsp soy sauce, 1 tsp peanut butter, 1 tsp chilli crisp, juice of 1/2 lime. Protein: 2 rashers bacon. Veg: 40g shredded carrot, 2 spring onions. Egg: 1. Toppings: toasted noodle crumbs, 1 tsp sesame seeds.
1. Crush half the noodles; toast in 1 tsp sesame oil, medium heat, 2 min till golden. Set aside.
2. Boil 400ml water on high; add noodles, seasoning, bacon, carrot. Cook 2 min.
3. Crack in the egg, lid on, low heat, 60 sec; yolk stays runny.
4. Off the heat, stir in peanut butter, chilli crisp and lime. Top with crumbs, spring onion, sesame.
VARIATIONS: (1) Tom yum: swap lime for 1 tbsp tom yum paste + 30g sliced mushrooms. (2) Breakfast: swap bacon for 1 sliced sausage + smoked paprika.
TIPS: (1) Undercook noodles 30 sec; they finish in the hot broth. (2) Hold back 2 tbsp broth before the peanut butter, so it coats, not drowns. (3) Serve at once; never lid the bowl — trapped steam sogs the crumbs.`;

mkdirSync("/output", { recursive: true });
// Gate: the scorer only accepts 1-1000 characters of non-whitespace text.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !/\S/.test(RECIPE)) {
  throw new Error(`Recipe length ${RECIPE.length} is outside the 1-1000 char gate`);
}
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars)`);
