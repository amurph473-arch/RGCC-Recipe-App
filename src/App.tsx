import { useState } from "react";

type Recipe = {
  id: number;
  name: string;
  category: string;
  tags: string[];
  ingredients: string;
  instructions: string;
  notes?: string; // ✅ add this (optional)
};



const sampleRecipes = [
  {
    id: 1,
    name: "GF Lemon Chicken",
    category: "Grill",
    tags: ["GF"],
    ingredients: "Chicken breast, lemon, olive oil, garlic",
    instructions: "Season chicken. Grill to 165°F. Finish with lemon."
  },
  {
  id: 3,
  name: "Caesar Dressing",
  category: "Dressing",
  tags: ["Egg", "Fish", "Dairy", "Cold Hold", "Banquet", "Pantry"],
  ingredients: `- 1 qt red wine vinegar
- 3/4 cup chopped garlic',
- 14 oz anchovies
- 1/2 cup sugar
- 1/4 cup salt
- 1 cup cracked black pepper
- 1 cup Dijon mustard
- 5 oz Worcestershire sauce
- 30 whole eggs
- 1.5 cups lemon juice
- 2 gallons salad oil
- 1/2 gallon olive oil`,
  instructions: `1) Combine vinegar, garlic, anchovies, sugar, salt, pepper, Dijon, Worcestershire, eggs, and lemon juice.
2) Blend until smooth.
3) Slowly stream in salad oil and olive oil while blending to emulsify.
4) Continue blending until fully emulsified and thick.
5) Hold refrigerated.`
},
{
  id: 4,
  name: "Red Wine Vinaigrette",
  category: "Dressing",
  tags: ["Vegan", "Gluten Free", "Cold Hold", "Pantry", "Make Ahead"],
  ingredients: `- 1 cup sherry vinegar
- 3 cups red wine vinegar
- 1/3 cup chopped garlic
- 1/3 cup chopped shallots
- 2.5 tbsp cracked black pepper
- 3 tbsp sugar
- 1 tsp Coleman's mustard powder
- 1/4 tsp curry powder
- 3 tbsp lemon juice
- 2.5 tbsp salt
- 3/4 cup Grey Poupon
- 3 cups olive oil
- 7.5 cups vegetable oil`,
  instructions: `1) Combine vinegars, garlic, shallots, pepper, sugar, mustard powder, curry powder, lemon juice, salt, and Dijon.
2) Blend until smooth.
3) Slowly stream in olive oil and vegetable oil while blending to emulsify.
4) Blend until fully incorporated.
5) Hold refrigerated.`
},
{
  id: 5,
  name: "Bang Bang Sauce",
  category: "Sauces",
  tags: ["Egg", "Fish", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 1 gallon Kewpie mayo
- 1/2 gallon sweet chili sauce
- 1 cup sriracha
- 1/2 cup rice wine vinegar
- 6 tbsp Szechuan chili flakes
- 1 cup fish sauce
- 2 tbsp paprika
- 2 tbsp Chinese five spice`,
  instructions: `1) Combine all ingredients in large mixing vessel.
2) Mix thoroughly until fully incorporated.
3) Chill before service.
4) Hold refrigerated.`
},{
  id: 6,
  name: "Adam's Beer Batter",
  category: "Fryer",
  tags: ["Egg", "Gluten", "Vegetarian", "A La Minute"],
  ingredients: `- 8 cups flour
- 8 cups rice flour
- 1/4 cup onion powder
- 1/4 cup garlic powder
- 8 egg yolks
- 1/4 cup salt
- 2 tbsp paprika
- Beer (preferably Kona Hawaiian or similar) — as needed for consistency`,
  instructions: `1) Combine flour, rice flour, onion powder, garlic powder, salt, and paprika.
2) Whisk in egg yolks.
3) Slowly add beer while mixing until desired batter consistency is reached.
4) Use immediately for frying.
5) Hold refrigerated if batching; whisk before use.`
},
{
  id: 7,
  name: "Chicken Wing Rub",
  category: "Fryer",
  tags: ["Gluten Free", "Make Ahead", "Par Fry", "Hot Hold"],
  ingredients: `FOR 1/4 CASE:
- 2 tbsp ground mustard
- 2 tbsp onion powder
- 2 tbsp garlic powder
- 1/4 cup White Magic

FOR 1 FULL CASE:
- 1/2 cup ground mustard
- 1/2 cup onion powder
- 1/2 cup garlic powder
- 1 cup White Magic`,
  instructions: `1) Toss wings evenly with seasoning.
2) Par fry at 325–350°F until cooked through and lightly set.
3) Cool on racks.
4) Hold refrigerated until service.
5) Finish fry at 375°F until crispy and hot.
6) Toss or sauce as needed for service.`
},
{
  id: 8,
  name: "Honey Mustard",
  category: "Sauces",
  tags: ["Egg", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 1 3/4 gallon mayonnaise
- 1/2 gallon yellow mustard
- 3 1/2 cups honey`,
  instructions: `1) Combine mayonnaise, yellow mustard, and honey in large mixing bowl.
2) Mix thoroughly until fully incorporated and smooth.
3) Chill before service.
4) Hold refrigerated.`
},
{
  id: 9,
  name: "Lemon Ricotta Pancakes (Quarter Batch)",
  category: "Pantry",
  tags: ["Egg", "Dairy", "Vegetarian", "Brunch", "A La Minute"],
  ingredients: `- 3 eggs
- 1 quart whole milk
- 1 1/4 cups buttermilk
- 2 1/4 cups ricotta cheese
- 4 oz (1 stick) melted butter
- 1 1/4 quarts AP flour (~5 cups)
- 32–33 g baking powder (~2 tbsp + 1 tsp)
- 3/8 cup sugar (~6 tbsp)
- 1 1/2 tsp kosher salt
- 1 tbsp + 1/8 tsp vanilla extract
- Zest of 3 lemons`,
  instructions: `1) Sift all dry ingredients together.
2) In separate bowl, combine all wet ingredients.
3) Fold wet ingredients into dry ingredients until just combined.
4) Let batter rest to allow dry ingredients to hydrate.
5) Cook on preheated griddle until golden brown and set.`
},
{
  id: 10,
  name: "Lobster Mayo",
  category: "Sauces",
  tags: ["Egg", "Fish", "Soy", "Gluten", "Cold Hold", "Make Ahead"],
  ingredients: `- 3 quarts mayonnaise
- 1 bottle sweet chili sauce
- 1/2 cup sriracha
- 1/4 cup fish sauce
- 1/4 cup soy sauce
- 1 bundle cilantro (stems minced, leaves rough chopped)
- 1/4 cup chopped mint`,
  instructions: `1) Combine mayonnaise, sweet chili, sriracha, fish sauce, and soy sauce.
2) Fold in minced cilantro stems and chopped leaves.
3) Add chopped mint and mix thoroughly.
4) Transfer to container, label, and date.
5) Hold refrigerated.`
},
{
  id: 11,
  name: "Maple Aioli",
  category: "Sauces",
  tags: ["Egg", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 6 cups mayonnaise
- 2 cups maple syrup
- 1/4 cup sriracha + 2 tbsp`,
  instructions: `1) Combine mayonnaise, maple syrup, and sriracha.
2) Mix until fully incorporated and smooth.
3) Adjust seasoning to taste.
4) Transfer to container, label and date.
5) Hold refrigerated.`
},
{
  id: 12,
  name: "Mirepoix (70 lb Short Rib Case)",
  category: "Banquet",
  tags: ["Gluten Free", "Vegan", "Prep Base", "Braised"],
  ingredients: `- 9 lb onions, cleaned and sliced on equator
- 4.5 lb carrots, peeled and left whole
- 4.5 lb celery, cleaned and left whole`,
  instructions: `1) Clean and prep vegetables as specified.
2) Use as braising base for one 70 lb case of short ribs.
3) Spread evenly in bottom of roasting pans or braising vessel.
4) Place short ribs over mirepoix and proceed with braise.`
},
{
  id: 13,
  name: "Miso Glaze",
  category: "Sauces",
  tags: ["Soy", "Sesame", "Gluten Free", "Make Ahead", "Hot Application"],
  ingredients: `- 1 cup mirin
- 1 cup sake
- 6 oz miso paste
- 4 tbsp sugar
- 3 tbsp sesame oil
- 1 tbsp minced ginger
- 1 tbsp minced garlic
- 1 tbsp minced shallot`,
  instructions: `1) Sweat ginger, garlic, and shallot until aromatic.
2) Add mirin, sake, sugar, and miso paste.
3) Bring to a simmer and reduce until lightly syrupy.
4) Remove from heat and stir in sesame oil.
5) Blend until smooth if needed.
6) Chill and hold refrigerated.`
},
{
  id: 14,
  name: "Miso-Honey Chili Aioli",
  category: "Sauces",
  tags: ["Egg", "Soy", "Sesame", "Gluten", "Cold Hold", "Make Ahead"],
  ingredients: `- 2 cups Kewpie mayo
- 2 tbsp white miso paste (Shiro miso)
- 1 1/2 tbsp honey
- 2 tsp rice vinegar
- 1 tsp toasted sesame oil
- 1/2–1 tsp gochujang
- 1/2 tsp soy sauce
- Dash of yuzu juice`,
  instructions: `1) Combine all ingredients in mixing bowl.
2) Whisk until fully smooth and incorporated.
3) Adjust heat level with additional gochujang if desired.
4) Chill before service.
5) Hold refrigerated.`
},
{
  id: 15,
  name: "Neutral Tuile Batter (Savory / Plain)",
  category: "Pantry",
  tags: ["Vegetarian", "Contains Gluten", "Plating Component", "Bake"],
  ingredients: `- 100 g all-purpose flour
- 100 g water
- 100 g neutral oil (grapeseed or canola)
- 1 g salt (adjust based on use)

Optional additions:
- Food coloring
- Fresh herbs
- Squid ink
- Beet juice
- Other flavor infusions`,
  instructions: `1) Whisk all ingredients until fully smooth with no lumps.
2) Rest batter at least 30 minutes to hydrate flour and allow bubbles to settle.
3) Spoon or spread into silicone molds (leaf, coral, lace, etc.).
4) Bake at 300–325°F (150–160°C) for 8–12 minutes until dry, lightly golden, and crisp.
5) Cool completely before removing from molds.
6) For extra crisp texture, substitute a small percentage of flour with rice flour or cornstarch.`
},
{
  id: 16,
  name: "Nut Ragu",
  category: "Sauces",
  tags: ["Contains Nuts", "Vegan", "Gluten Free", "Oven Braised", "Make Ahead"],
  ingredients: `- 1/2 cup raw almonds
- 1/2 cup raw cashews
- 1/2 cup raw hazelnuts
- 1/2 cup raw pistachios
- 1/2 cup raw walnuts
- 1/2 cup olive oil
- 40 garlic cloves, smashed
- 1/2 tsp finely chopped fresh rosemary
- 1/2 tsp finely chopped fresh thyme
- 1/4 tsp freshly ground black pepper
- 1/8 tsp dried chile flakes
- Kosher salt
- 1.5 tbsp tomato paste
- 2.5 cups canned whole peeled tomatoes, crushed by hand with juices`,
  instructions: `1) Chop nuts with chef’s knife until fairly fine with varied texture (not powdery).
2) Heat oven to 300°F.
3) Heat olive oil in heavy-bottom pan.
4) Add garlic and cook gently 4–5 minutes until softened, do not brown.
5) Add chopped nuts and cook gently, stirring frequently, until lightly toasted and fragrant (3–5 minutes).
6) Add rosemary, thyme, pepper, chile flakes, and 1 tsp kosher salt.
7) Add tomato paste and cook until slightly darkened, stirring to coat nuts evenly.
8) Add crushed tomatoes and juices; stir to combine.
9) Bring to simmer 2–3 minutes.
10) Cover and transfer to oven.
11) Cook 1.5–2 hours until nuts are very soft and sauce is concentrated and integrated.
12) Stir occasionally and add water if sauce begins to dry out.`
},
{
  id: 17,
  name: "Onion Jam (Banquet Batch – 4 Cup Yield)",
  category: "Banquet",
  tags: ["Vegetarian", "Gluten Free", "Make Ahead", "Cold Hold", "Banquet"],
  ingredients: `- 6 lb onions (yellow + red mix), thinly sliced
- 4 tbsp olive oil
- 4 tbsp butter
- 2 tsp kosher salt
- 1 tsp black pepper
- 4 cloves garlic, minced
- 1/2 cup brown sugar OR 6 tbsp honey
- 1 cup sherry vinegar
- 1 cup red wine
- 2 tbsp balsamic vinegar (finish)
- 2–3 sprigs thyme`,
  instructions: `1) Heat olive oil and butter in large rondeau.
2) Add onions, salt, and pepper. Cover and cook 10 minutes to soften.
3) Uncover and caramelize low and slow 35–45 minutes until deep brown and jammy.
4) Add garlic and cook 1 minute.
5) Add brown sugar (or honey), sherry vinegar, and red wine.
6) Reduce 15–20 minutes until thick and glossy.
7) Finish with balsamic vinegar and thyme. Adjust seasoning.
8) Cool completely.
9) Store refrigerated up to 1 week or freeze.`
},
{
  id: 18,
  name: "Oreo Cookies (Chocolate Wafer)",
  category: "Pastry",
  tags: ["Vegetarian", "Contains Gluten", "Dairy", "Bake", "Dessert"],
  ingredients: `- 4 oz unsalted butter
- 1/2 cup sugar
- 4 tbsp light corn syrup
- 1/2 tsp baking soda
- 1/4 tsp kosher salt
- 1/4 tsp coconut extract
- 1 1/4 cups all-purpose flour
- 1/3 cup + 1 tbsp cocoa powder`,
  instructions: `1) Combine butter, sugar, corn syrup, baking soda, salt, and coconut extract in stand mixer fitted with paddle.
2) Mix on low to moisten, then increase to medium and beat until light and fluffy (about 5 minutes), scraping bowl halfway through.
3) Sift flour and cocoa powder together.
4) Add dry ingredients to butter mixture while mixing on low.
5) Mix until dough forms; it will appear dry at first, then come together into stiff dough.
6) Proceed with shaping and baking as needed.`
},
{
  id: 20,
  name: "Peanut Butter Chocolate Eggs (Banquet Batch – 70–90 Yield)",
  category: "Banquet",
  tags: ["Contains Nuts", "Dairy", "Vegetarian", "Dessert", "Banquet"],
  ingredients: `- 30 tbsp (1 lb + 14 tbsp) unsalted butter, softened
- 5 cups creamy peanut butter (not natural style)
- 12 1/2 cups confectioners' sugar
- 2 1/2 tsp vanilla extract
- 5/8 tsp salt
- 60 oz semi-sweet chocolate (3 lb 12 oz), chopped
- 5 tsp vegetable oil
- Optional: coarse or flaky sea salt`,
  instructions: `1) Line sheet trays with parchment.
2) Beat butter until smooth and creamy.
3) Add peanut butter and mix until combined.
4) Add confectioners' sugar, vanilla, and salt; mix on low until fully incorporated.
5) Portion 1.5 tbsp (approx 1 oz) per egg and shape into egg form (~3/4 inch thick).
6) Chill at least 1 hour (or up to 1 day).
7) Melt chocolate with oil until smooth; cool slightly before dipping.
8) Dip chilled eggs, tap off excess chocolate, and return to tray.
9) Chill until chocolate fully set (about 30 minutes).
10) Store refrigerated up to 2 weeks or freeze for longer storage.`
},
{
  id: 21,
  name: "Pistachio Pesto",
  category: "Sauces",
  tags: ["Contains Nuts", "Dairy", "Vegetarian", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 4 cups tightly packed fresh basil (leaves and tender stems)
- 1/2 cup unsalted raw pistachios
- 1/4 cup extra virgin olive oil (plus more as needed)
- 1/4 cup grated Parmesan
- 2 garlic cloves
- Sea salt to taste`,
  instructions: `1) Place basil, pistachios, olive oil, Parmesan, and garlic in food processor.
2) Pulse until coarse but cohesive (not fully smooth).
3) Taste and season with sea salt.
4) Add additional olive oil as needed for desired loose consistency.
5) Hold refrigerated with thin layer of oil on top to prevent oxidation.`
},
{
  id: 22,
  name: "Pizza Poolish",
  category: "Pizza",
  tags: ["Contains Gluten", "Fermentation", "Prep Base", "Pizza Station"],
  ingredients: `- 1500 g water
- 1500 g flour
- 10 g yeast`,
  instructions: `1) Combine flour and yeast in mixing bowl.
2) Add water and mix until fully hydrated and no dry flour remains.
3) Cover loosely and ferment at room temperature until bubbly and doubled in size (typically 12–16 hours depending on ambient temperature).
4) Use as preferment for pizza dough.`
},
{
  id: 23,
  name: "Quiche Dough (Banquet Batch – ~4¼ Half-Sheet Pans)",
  category: "Banquet",
  tags: ["Contains Gluten", "Dairy", "Vegetarian", "Prep Base", "Bake"],
  ingredients: `- 37 1/2 oz all-purpose flour (~8 1/2 cups)
- 1 1/2 tsp kosher salt
- 31 1/2 oz cold grated butter (~4 cups)
- 1 cup ice water (adjust slightly as needed during mixing)`,
  instructions: `1) Sift flour and salt together.
2) Add cold grated butter and incorporate just until mixture resembles coarse crumbs.
3) Add ice water and mix just until dough comes together — do not overmix.
4) Rest dough before rolling and lining pans.
5) Roll, dock if needed, and line half-sheet pans as required for quiche production.`
},
{
  id: 24,
  name: "Rochester Chimichurri",
  category: "Saute",
  tags: ["Vegan", "Gluten Free", "Sauces", "Cold Hold", "Make Ahead", "Herb Sauce"],
  ingredients: `- 1 bunch parsley, leaves only
- 1 bunch cilantro, leaves and tender stems
- 1 garlic clove, smashed
- 1 jalapeño, deseeded and rough chopped
- 1/2 shallot, rough chopped
- 1/2 tsp crushed red pepper
- Olive oil (just enough to bind)
- Zest of 1 lime
- Splash of red wine vinegar
- Kosher salt and black pepper to taste`,
  instructions: `1) Combine parsley, cilantro, garlic, jalapeño, shallot, and crushed red pepper in food processor.
2) Pulse until finely chopped but still textured — do not puree.
3) Slowly drizzle in olive oil just until the herbs are lightly coated and spoonable. The sauce should remain herb-forward, not oil-heavy.
4) Season with salt, black pepper, lime zest, and a splash of red wine vinegar.
5) Adjust acidity and seasoning.
6) Hold refrigerated. Bring to room temperature before service.`
},
{
  id: 25,
  name: "Spicy Green Yogurt",
  category: "Sauces",
  tags: ["Dairy", "Vegetarian", "Gluten Free", "Cold Hold", "Make Ahead", "Herb Sauce"],
  ingredients: `- 1 cup olive oil
- 1 cup rough chopped cilantro (stems included)
- 1 cup rough chopped parsley (stems included)
- 10 garlic cloves, smashed
- 4 tsp ground cumin
- 2 tbsp ground coriander
- 2 tbsp lemon juice
- 2 tbsp kosher salt
- 2 jalapeños, deseeded and diced
- 2 cups yogurt`,
  instructions: `1) Place olive oil, cilantro, parsley, garlic, cumin, coriander, lemon juice, salt, and jalapeños into food processor.
2) Pulse until herbs are finely chopped but not fully puréed.
3) In separate bowl, whisk yogurt until smooth.
4) Fold herb mixture into yogurt and whisk until evenly combined.
5) Adjust salt and acidity as needed.
6) Hold refrigerated.`
},
{
  id: 26,
  name: "Steak Rub",
  category: "Grill",
  tags: ["Gluten Free", "Spice Blend", "Make Ahead", "Grill Station"],
  ingredients: `- 1/2 cup dried marjoram
- 1/2 cup dried tarragon
- 1/4 cup dried thyme
- 1 quart onion powder
- 3 cups garlic powder
- 1 cup curry powder
- 1 cup paprika
- 1 cup kosher salt
- 1 cup black pepper`,
  instructions: `1) Grind marjoram, tarragon, and thyme in spice grinder until fine.
2) Combine ground herbs with onion powder, garlic powder, curry powder, paprika, salt, and black pepper.
3) Mix thoroughly until evenly distributed.
4) Store in airtight container in dry storage.
5) Label and date.`
},
{
  id: 27,
  name: "Sushi Rice",
  category: "Pantry",
  tags: ["Gluten Free", "Make Ahead", "Prep Base", "Cold Hold"],
  ingredients: `- 4 cups sushi rice
- 4 1/2 cups water
- Salt to taste

Seasoning:
- 1/2 cup rice wine vinegar
- 1/4 cup + 1 1/2 tsp sugar
- Pinch of salt`,
  instructions: `1) Rinse rice until water runs clear.
2) Combine rice and water in steamer or rice cooker.
3) Steam/cook for approximately 20 minutes until tender.
4) While rice cooks, combine rice wine vinegar, sugar, and salt; stir until dissolved.
5) Transfer hot rice to wide bowl.
6) Gently fold in vinegar mixture using wooden spoon or paddle.
7) Allow rice to cool slightly before service.
8) Hold covered at room temperature for service; do not refrigerate.`
},
{
  id: 28,
  name: "Vegan Smash Burger",
  category: "Grill",
  tags: ["Vegan", "Gluten Free", "Vegetarian", "Make Ahead", "A La Minute"],
  ingredients: `- 2 cups cooked sushi rice
- 1 cup cooked red beans
- 1 diced tomato
- 1 minced jalapeño
- 1 tbsp minced garlic
- 1 tbsp minced shallot
- 1 cup minced mushrooms (cooked)
- 1 tbsp mirin
- 1 tbsp paprika
- 1 tbsp mushroom powder
- 1 tbsp balsamic vinegar
- 1 tbsp nutritional yeast
- 1 tbsp chickpea flour`,
  instructions: `1) While rice and beans are still warm, lightly blend or mash together — leave some texture.
2) Sauté mushrooms, garlic, and shallot until moisture is reduced; cool slightly.
3) Combine rice-bean mixture with cooked mushrooms and remaining ingredients.
4) Mix thoroughly until cohesive.
5) Portion using 2 oz scoop and form into balls.
6) Chill or freeze to firm.
7) Smash on hot flat top and cook until deeply caramelized and heated through.`
},
{
  id: 29,
  name: "Wasabi Mayo",
  category: "Sauces",
  tags: ["Egg", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 4 tbsp wasabi powder
- 1 tbsp water
- 2 cups mayonnaise`,
  instructions: `1) Combine wasabi powder and water to form a smooth paste.
2) Let paste sit 1–2 minutes to fully hydrate and develop heat.
3) Fold wasabi paste into mayonnaise until fully incorporated.
4) Adjust heat level if needed.
5) Transfer to container, label and date.
6) Hold refrigerated.`
},
{
  id: 30,
  name: "White Magic",
  category: "Pantry",
  tags: ["Gluten Free", "Spice Blend", "Make Ahead", "Prep Base"],
  ingredients: `- 1 box kosher salt
- 1/4 cup white pepper`,
  instructions: `1) Combine kosher salt and white pepper.
2) Mix thoroughly until evenly distributed.
3) Store in airtight container.
4) Label and date.`
},
{
  id: 31,
  name: "Asian Meatballs (6 lb Yield)",
  category: "Banquet",
  tags: ["Contains Gluten", "Egg", "Soy", "Sesame", "Make Ahead", "Banquet"],
  ingredients: `- 6 lb ground pork (or 50/50 pork & beef)
- 1 1/4 cup panko breadcrumbs
- 4 large eggs
- 9 cloves garlic, minced
- 4 tbsp fresh ginger, grated
- 6 green onions, finely chopped
- 4 tbsp soy sauce
- 2 tbsp sesame oil
- 2 tbsp chili paste (sambal, gochujang, or sriracha)
- 2 1/2 tbsp brown sugar or honey
- 2 tsp kosher salt
- 1 1/4 tsp black pepper`,
  instructions: `1) Combine all ingredients in large mixing bowl.
2) Mix gently until evenly incorporated — do not overwork.
3) Portion into 1 oz balls.
4) Place on lined sheet trays.
5) Bake or roast until cooked through (internal temp 160–165°F).
6) Cool, label, and hold refrigerated or freeze for service.`
},
{
  id: 32,
  name: "Balsamic Vinaigrette (Banquet Batch)",
  category: "Banquet",
  tags: ["Contains Gluten", "Make Ahead", "Dressings", "Cold Hold", "Salad Station"],
  ingredients: `- 1/2 quart red onion, minced
- 1 bottle Worcestershire sauce
- 6 cups balsamic vinegar
- 1 cup lemon juice
- 12 oz rice wine vinegar
- 4 oz red wine vinegar
- 8 oz Dijon mustard
- 1 gallon olive oil
- 1 gallon salad oil
- 1/2 cup sugar
- 1/8 cup cracked black pepper
- 1/2 cup kosher salt`,
  instructions: `1) Combine red onion, Worcestershire, balsamic vinegar, lemon juice, rice wine vinegar, red wine vinegar, Dijon mustard, sugar, salt, and cracked pepper in large mixing vessel.
2) Blend until onions are well incorporated.
3) Slowly stream in olive oil and salad oil while blending to emulsify.
4) Blend until fully emulsified and smooth.
5) Taste and adjust seasoning.
6) Transfer to labeled containers and refrigerate.`
},
{
  id: 33,
  name: "Beer Cheese",
  category: "Pantry",
  tags: ["Dairy", "Contains Gluten", "Make Ahead", "Cold Hold"],
  ingredients: `- 2 lb shredded cheddar
- 2 lb cream cheese
- 6 tbsp Worcestershire sauce
- 2 tbsp Dijon mustard
- 4–8 garlic cloves, minced
- 8–12 green onions, chopped
- 2 cups beer`,
  instructions: `1) In mixer fitted with paddle, combine cream cheese and cheddar until blended.
2) Add Worcestershire, Dijon, garlic, and green onions; mix until incorporated.
3) Slowly add beer while mixing until desired consistency is reached.
4) Adjust seasoning.
5) Transfer to container, label and date.
6) Hold refrigerated.`
},
{
  id: 34,
  name: "Broccoli Miso Rigatoni",
  category: "Saute",
  tags: ["Contains Gluten", "Dairy", "Soy", "Vegetarian", "A La Minute"],
  ingredients: `- 1 tbsp olive oil
- 1.5 tsp white miso
- Garlic (minced)
- 0.5 tsp coarsely ground black pepper
- Pinch crushed red pepper flakes
- Cooked broccoli
- Cooked rigatoni
- 1/4 cup grated Parmesan
- Reserved pasta water
- Preserved lemon peel, rinsed and drained`,
  instructions: `1) Heat olive oil in sauté pan.
2) Add miso, garlic, black pepper, and red pepper flakes; sauté 30–45 seconds until fragrant.
3) Fold in cooked broccoli.
4) Add rigatoni and toss.
5) Add Parmesan and a splash of reserved pasta water.
6) Toss until glossy and emulsified.
7) Finish with preserved lemon peel.
8) Adjust seasoning and serve immediately.`
},
{
  id: 35,
  name: "Wheatberry Winter Beets",
  category: "Pantry",
  tags: ["Contains Gluten", "Vegetarian",],
  ingredients: `- 4 cups golden raisins
- 1 cup white wine vinegar
- 16 garlic cloves
- Cooked wheatberries
- Roasted beets
- Lemon juice
- Chopped parsley
- Chopped mint
- Chili flakes
- Kosher salt and black pepper
- Olive oil
- Pistachio butter (for plating)`,
  instructions: `1) Combine golden raisins, white wine vinegar, and garlic; let sit 1 hour.
2) Discard garlic cloves.
3) Fold in cooked wheatberries and roasted beets.
4) Add lemon juice, parsley, mint, and chili flakes.
5) Season with salt and pepper.
6) Add olive oil to finish.
7) Plate over pistachio butter.`
},

{
  id: 36,
  name: "Cauliflower Bolognese (Banquet Batch)",
  category: "Banquet",
  tags: ["Vegetarian", "Soy", "Dairy Optional", "Make Ahead", "Hot Hold", "Sauce"],
  ingredients: `- 1 7/8 cups olive oil, divided (~1 cup for cauliflower, ~7/8 cup for vegetables)
- 15 lb grated cauliflower
- 3 3/4 cups finely diced onion
- 7 1/2 cups finely diced carrot
- 7 1/2 cups finely diced celery
- 1 7/8 cups white miso (approx 2 cups rounded)
- 15 tbsp soy sauce (~3/4 cup + 3 tbsp)
- 1 7/8 tsp ground nutmeg
- 4 #10 cans crushed tomatoes
- 7 1/2 cups milk or plant-based milk alternative
- Fine sea salt, to taste`,
  instructions: `1) Heat approximately 1 cup olive oil in tilt skillet or large rondeau over medium-high heat.
2) Add grated cauliflower and sauté 4–5 minutes until lightly browned. Remove and reserve.
3) Add remaining olive oil and sweat onions, carrots, and celery over medium heat 5–6 minutes until softened but not browned.
4) Stir in miso, soy sauce, and nutmeg; cook about 1 minute until fragrant.
5) Add crushed tomatoes and milk (or plant-based milk). Simmer gently 15–20 minutes.
6) Return browned cauliflower to pan.
7) Simmer additional 10–15 minutes to meld flavors.
8) Adjust seasoning with fine sea salt.
9) Hold hot for service or cool and refrigerate for later use.`
},
{
  id: 37,
  name: "Cereal Milk (Cornflake)",
  category: "Pastry",
  tags: ["Dairy", "Vegetarian", "Make Ahead", "Cold Hold", "Dessert Component"],
  ingredients: `- 5 1/2 cups cornflakes
- 7 1/2 cups cold milk
- 4 tbsp tightly packed brown sugar
- 1/2 tsp kosher salt`,
  instructions: `1) Spread cornflakes on parchment-lined sheet pan.
2) Toast at 300°F for 15 minutes until lightly golden.
3) Cool completely.
4) Transfer toasted cornflakes to large pitcher.
5) Pour milk over cereal and stir vigorously.
6) Steep 20 minutes at room temperature.
7) Strain through fine-mesh sieve, pressing gently to extract milk (do not force solids through).
8) Whisk in brown sugar and salt until dissolved.
9) Refrigerate up to 1 week.`
},
{
  id: 38,
  name: "Sweet Corn Cereal Milk (Cap’n Crunch)",
  category: "Pastry",
  tags: ["Dairy", "Vegetarian", "Make Ahead", "Cold Hold", "Dessert Component"],
  ingredients: `- Cap’n Crunch cereal
- Milk
- Brown sugar
- Kosher salt`,
  instructions: `1) Measure Cap’n Crunch.
2) Do NOT toast.
3) Crush cereal by hand to coarse sand/gravel texture.
4) Steep in milk 20 minutes at room temperature.
5) Strain gently.
6) Whisk in brown sugar and salt.
7) Refrigerate until needed.`
},
{
  id: 39,
  name: "Beef Barbacoa & Black Bean Soup",
  category: "Soup",
  tags: ["Beef", "Gluten Free", "Hot Hold", "Make Ahead"],
  ingredients: `- 7.5 lb beef barbacoa, shredded (with juices)
- 1 1/2 cups oil (olive or neutral)
- 4 1/2 lb yellow onion, diced
- 3 lb red bell pepper, diced
- 2 1/2 lb carrots, diced
- 1 1/2 lb celery, diced
- 1/2 cup garlic, minced
- 1 cup tomato paste
- 1 bucket roasted tomatoes, drained and rough chopped
- 2 1/2 gallons beef stock (10 qts)
- 3 qts cooked black beans
- 2 lb corn kernels
- 3 tbsp ground cumin
- 3 tbsp smoked paprika
- 1 tbsp ground coriander
- 4–5 chipotles in adobo, minced
- Juice of 6–7 limes
- Salt and pepper to taste`,
  instructions: `1) Sweat onions, peppers, carrots, and celery in oil until softened.
2) Add garlic and tomato paste; cook until fragrant and lightly caramelized.
3) Add roasted tomatoes, beef stock, chipotles, and spices. Simmer 20 minutes.
4) Stir in black beans and corn; cook 10 minutes.
5) Fold in barbacoa and juices; simmer gently 15 minutes.
6) Adjust seasoning with lime juice, salt, and pepper before service.
7) Hold hot for service or cool rapidly for storage.`
},
{
  id: 40,
  name: "Butternut Squash Soup (Banquet Batch – ~4.9 Gallons)",
  category: "Soup",
  tags: ["Dairy", "Vegetarian", "Hot Hold", "Make Ahead"],
  ingredients: `- 13 large butternut squash (~40 lb raw / 30 lb usable flesh)
- 2 1/2 lb yellow onion (6–7 small or 3 large), diced
- 13 garlic cloves
- 3/4 cup canola oil
- 13 qt chicken stock (3 1/4 gal)
- 30–35 sprigs thyme (or ~1/2 cup picked leaves)
- 2 tbsp black peppercorns
- 6–7 bay leaves
- 1 1/2 cups brown sugar
- 1 tbsp nutmeg
- 6 1/2 cups heavy cream (~1.6 qt)
- 1 1/2 cups finely grated Parmesan (~6 oz)
- Kosher salt and black pepper to taste (approx 1/4 cup kosher salt total, adjust as needed)`,
  instructions: `1) Preheat oven to 350°F.
2) Split squash in half, remove seeds, and season with brown sugar, salt, and pepper.
3) Place cut-side up on roasting rack and roast 45 minutes or until tender.
4) Remove from oven and cool.
5) Prepare sachet with thyme, peppercorns, and bay leaves.
6) In large pot over medium heat, add oil and sweat onions and garlic until softened.
7) Scoop roasted squash flesh and discard skins.
8) Add squash, chicken stock, sachet, and nutmeg to pot.
9) Simmer 15 minutes.
10) Remove sachet and blend until smooth with immersion blender.
11) Add heavy cream and simmer additional 10 minutes.
12) Stir in Parmesan and adjust seasoning.
13) Hold hot for service or chill rapidly for storage.`,
  notes: `- Chill rapidly if holding more than same-day service.
- Properly chilled soup holds 3–4 days refrigerated.
- Garnish with soft whipped cream and grated nutmeg.`
},
{
  id: 41,
  name: "Black Bean, Corn & Gochujang Spinach Stew",
  category: "Soup",
  tags: ["Vegan", "Soy", "Sesame", "Gluten Optional", "Hot Hold", "Make Ahead",],
  ingredients: `- 1 cup sesame oil
- 8 shallots, halved and thinly sliced
- 16 garlic cloves, thinly sliced
- 8 large red bell peppers, diced
- 5 lb fresh spinach
- 112 oz black beans, drained and rinsed
- 8 cups fresh or frozen corn
- 8 cups coconut milk
- 2 cups gochujang
- 5 tbsp + 1 tsp soy sauce
- 4 tsp ground black pepper
- Fine sea salt to taste`,
  instructions: `1) Heat sesame oil over medium heat.
2) Add shallots and garlic; sauté 3–4 minutes until translucent.
3) Add diced red bell peppers; sauté 4–5 minutes until just softened.
4) Add spinach in batches, folding in with tongs as it wilts.
5) Cook until spinach is fully wilted and most liquid has evaporated.
6) Add black beans and corn; stir to combine.
7) Stir in coconut milk, gochujang, soy sauce, and black pepper.
8) Bring to a boil over high heat.
9) Immediately reduce heat and simmer 1–2 minutes.
10) Remove from heat and adjust seasoning with fine sea salt.
11) Hold hot for service or cool rapidly for storage.`
},
{
  id: 42,
  name: "Black Bean Soup (2 Gallons)",
  category: "Soup",
  tags: ["Gluten Free", "Hot Hold", "Make Ahead", "Vegetarian Optional",],
  ingredients: `- 4 lb dried black beans (or ~6 #10 cans, rinsed & drained)
- 1/2 cup olive oil OR 1/2 lb bacon/ham (optional)
- 2 1/2 lb onions, diced
- 1 1/2 lb carrots, diced
- 1 1/2 lb celery, diced
- 3 bell peppers (red, yellow, green), diced
- 8 cloves garlic, minced
- 2 tbsp cumin
- 1 tbsp smoked paprika
- 1 tbsp oregano (Mexican oregano preferred)
- 2 tsp chili powder (optional)
- 3 bay leaves
- 2 gallons chicken or vegetable stock
- 1/2 cup tomato paste
- 1/4 cup red wine vinegar or lime juice
- Salt and black pepper to taste
- 1/2 cup chopped cilantro (garnish)`,
  instructions: `1) If using dried beans: soak overnight, then simmer until just tender; drain.
2) Heat oil (or render bacon/ham) in stockpot.
3) Sweat onions, carrots, celery, and peppers 8–10 minutes until softened.
4) Add garlic; cook 1 minute.
5) Stir in cumin, paprika, oregano, chili powder, and tomato paste; cook 2–3 minutes to bloom.
6) Add beans, stock, and bay leaves.
7) Bring to boil, reduce to simmer, cook uncovered 45–60 minutes.
8) Remove bay leaves.
9) Purée approximately 1/3 of soup to thicken while maintaining texture.
10) Stir in vinegar or lime juice; adjust salt and pepper.
11) Hold hot for service or cool rapidly for storage.`,
},
{
  id: 43,
  name: "Brazilian Moqueca (2 Gallons)",
  category: "Soup",
  tags: ["Shellfish", "Fish", "Coconut", "Gluten Free"],
  ingredients: `SEAFOOD:
- 2 lb scallops
- 2 lb shrimp, peeled & deveined
- 2 lb firm white fish (snapper, cod, or halibut)

MARINADE:
- Juice of 6 limes
- 10 cloves garlic, minced
- 1 1/2 tbsp salt
- 1 tbsp black pepper
- 1 tbsp paprika

STEW BASE:
- 1/2 cup olive oil
- 4 large onions, finely chopped
- 4 red bell peppers, sliced
- 3 yellow bell peppers, sliced
- 8 large tomatoes, diced
- 1 1/2 tbsp smoked paprika
- 1 tsp red pepper flakes (adjust to heat)
- 6 cups fish or seafood stock
- 4 cans (14 oz each) coconut milk
- 1/2 cup palm oil (dendê oil) (or extra olive oil)
- 1 cup chopped cilantro
- 1/2 cup chopped green onions`,
  instructions: `1) Marinate seafood: combine scallops, shrimp, and fish with lime juice, garlic, salt, pepper, and paprika. Hold 30 minutes.
2) In stockpot, heat olive oil over medium heat. Sauté onions 5 minutes until soft.
3) Add bell peppers and cook 4 minutes.
4) Stir in tomatoes, smoked paprika, and red pepper flakes.
5) Add fish/seafood stock and simmer 10 minutes.
6) Stir in coconut milk.
7) Add marinated seafood and gently simmer 5–7 minutes until shrimp are pink and scallops are opaque (do not overcook).
8) Stir in palm oil (if using).
9) Finish with cilantro and green onions.
10) Serve with white rice and farofa (toasted cassava flour).`
},
{
  id: 44,
  name: "Carrot, Apple & Harissa Soup (2 Gallons)",
  category: "Soup",
  tags: ["Vegan", "Gluten Free"],
  ingredients: `- 10 lb carrots, peeled and cut into 1/2-inch diagonal slices
- 6–7 large Granny Smith apples, cored and cut into 1-inch wedges
- 1/3 cup olive oil
- 1 tbsp + 1/4 tsp kosher salt (for roasting)
- 1 1/2 tsp baking soda
- 6 quarts water
- 3/4 cup + 1 tbsp fresh lemon juice
- 1/3 cup + 1/2 tbsp minced fresh ginger
- 2 tbsp + 1/2 tsp harissa paste
- Salt to taste`,
  instructions: `1) Preheat oven to 350°F.
2) Toss carrots and apples with olive oil, kosher salt, and baking soda until evenly coated.
3) Spread on sheet trays and roast 25–30 minutes until carrots are tender and lightly caramelized.
4) In batches, blend roasted mixture with water, lemon juice, ginger, and harissa until very smooth.
5) Combine batches in large pot and adjust consistency with additional water if needed.
6) Season to taste with salt.
7) Serve hot or chill rapidly for cold service.`
},
{
  id: 45,
  name: "House Chili (Large Batch Production)",
  category: "Soup",
  tags: ["Beef", "Pork", "Contains Gluten", "Hot Hold"],
  ingredients: `MEAT:
- 1 whole top round, medium grind
- 2 pork butts, medium grind
- Additional beef trim equal to 1 top round, medium grind
- Cumin and chili powder (liberal seasoning, overnight)

BEANS:
- 1/2 four-gallon bucket dried red beans, soaked overnight

AROMATICS:
- 1 deep 200 pan medium-diced onions
- 1 deep 200 pan diced mixed peppers
- 1 six-pan minced garlic
- 1 six-pan diced jalapeños

BASE:
- 6 #10 cans tomatoes in juice
- 2 gallons beef stock (for cooking beans)
- 4–5 gallons beef stock (for chili base)
- Tomato paste (for base)
- 4 full scoops all-purpose flour

FINISH SEASONING:
- Salt
- White pepper
- Black pepper
- Cayenne
- Chili powder
- Cumin
- Garlic powder
- Onion powder
- Beef consommé base
- Maggi
- Worcestershire
- Tabasco`,
  instructions: `1) Season all ground meat liberally with cumin and chili powder. Hold overnight.
2) Soak dried beans overnight. Cook in 2 gallons seasoned beef stock until tender.
3) In large kettle, sear ground meat in batches until well browned.
4) Add onions, peppers, garlic, and jalapeños; sauté in rendered fat.
5) Add flour and cook 4–5 minutes to form roux, stirring constantly.
6) Add tomatoes and half of stock/tomato paste mixture, stirring constantly.
7) Add cooked beans with cooking liquid.
8) Adjust thickness with remaining stock and tomato paste.
9) Season aggressively and balance flavors.
10) Simmer, stirring constantly to prevent scorching.
11) Hold hot for service or cool rapidly for storage.`
},
{
  id: 46,
  name: "New England Clam Chowder (Large Batch)",
  category: "Soup",
  tags: ["Shellfish", "Dairy", "Contains Gluten", "Pork", "Hot Hold"],
  ingredients: `AROMATICS:
- 1 full 200 pan diced onion
- 1 full 200 pan diced celery

BASE:
- 1 heaping full 6 pan diced bacon
- 6 oz bacon grease (additional if needed)
- 2 heaping scoops all-purpose flour
- 8–10 #5 cans clam juice
- 2 gallon bucket square-cut raw potatoes
- 2 gallons clams in juice

FINISH:
- Heavy cream (added day of service)

SEASONING:
- Salt
- White pepper
- Tabasco
- Worcestershire
- Clam base`,
  instructions: `1) Render bacon with additional bacon grease until browned.
2) Add onions and celery; sauté until softened.
3) Stir in flour to form roux; cook 3–4 minutes, stirring constantly.
4) Add clam juice gradually (2 cans at a time), mixing constantly to prevent lumps.
5) Add potatoes and cook until tender.
6) Add clams and their juice; heat gently (do not overcook).
7) Adjust thickness with additional clam juice if needed.
8) Finish with heavy cream day of service.
9) Season with salt, white pepper, Tabasco, Worcestershire, and clam base.
10) Hold hot but do not boil after clams are added.`
},
{
  id: 47,
  name: "Corn & Black Bean Soup with Fresno Peppers (3 Gallons)",
  category: "Soup",
  tags: ["Vegetarian Optional", "Gluten Free", "Hot Hold", "Make Ahead",],
  ingredients: `- 1/2 cup neutral oil (canola, sunflower, etc.)
- 6 medium onions, small dice (~3 lb)
- 12 Fresno peppers, thinly sliced (seeded for less heat)
- 18 cloves garlic, minced (~3 oz)
- 6 tbsp ground cumin
- 6 tbsp smoked paprika
- 3 tbsp ground coriander
- 3 gallons vegetable or chicken stock (24 qt)
- 12 cups corn kernels (~6 lb frozen or fresh)
- 9 (15 oz) cans black beans OR 15 cups cooked beans (~7 1/2 lb cooked)
- 3 bay leaves
- Salt and black pepper to taste
- Juice of 6 limes (~3/4 cup)
- 3/4 cup chopped cilantro`,
  instructions: `1) Heat oil in large stockpot or tilt skillet.
2) Add onions and Fresno peppers; sauté ~10 minutes until softened.
3) Add garlic, cumin, smoked paprika, and coriander; cook 1–2 minutes until fragrant.
4) Add stock, corn, black beans, and bay leaves.
5) Bring to a boil, then reduce to a gentle simmer for 25–30 minutes.
6) Remove bay leaves.
7) Stir in lime juice and cilantro.
8) Season to taste with salt and black pepper.
9) Optional: for thicker body, purée about 1 gallon of soup and stir back in.`
},
{
  id: 48,
  name: "French Onion Soup (Large Batch)",
  category: "Soup",
  tags: ["Beef", "Contains Gluten Optional", "Hot Hold",],
  ingredients: `- 15 large onions, julienned
- 1/2 gallon sherry
- 2 gallons beef stock
- Sachet of thyme, black peppercorns, and bay leaves
- Salt to taste
- Coarsely ground black pepper
- Worcestershire
- Tabasco
- Maggi`,
  instructions: `1) In tilt skillet over high heat, caramelize julienned onions.
   (Tip skillet slightly forward so moisture pools at front and onions continue to brown.)
2) Deglaze with half the sherry; scrape fond and allow liquid to fully evaporate.
3) Add remaining sherry and reduce by approximately half.
4) Add beef stock and sachet.
5) Transfer to large pot and simmer covered for 1 hour.
6) Remove sachet.
7) Adjust seasoning with salt, coarse black pepper, Worcestershire, Tabasco, and Maggi.
8) Hold hot for service.`,
},
{
  id: 49,
  name: "Mulligatawny Soup (Anglo-Indian)",
  category: "Soup",
  tags: ["Chicken", "Dairy", "Contains Gluten", "Coconut", "Hot Hold"],
  ingredients: `- 3/4 lb butter (12 tbsp / 1 1/2 sticks)
- 6 large onions, chopped (~3 lb)
- 12 inches fresh ginger, finely chopped (~1 1/2 cups)
- 6 apples, diced with peel (~3 lb)
- 6 carrots, sliced (~2 lb)
- 6 celery ribs, sliced (~1 1/2 lb)
- 6 heaping tbsp curry powder (~2/3 cup)
- 6 tbsp all-purpose flour
- 24 tomatoes, coarsely chopped (~7–8 lb)
- 1/2 cup tomato paste
- 16 cups (1 gallon) chicken stock
- 12 bay leaves
- Kosher salt and fresh ground black pepper to taste
- 3 cups coconut milk
- 3 lb cooked chicken, shredded
- Juice of 3 limes
- Chopped cilantro (garnish)`,
  instructions: `1) Melt butter in large stockpot over medium heat.
2) Add onions and ginger; sweat 10 minutes without browning.
3) Add apples, carrots, and celery; cover and cook 5 minutes.
4) Stir in curry powder; cook 1 minute to bloom.
5) Sprinkle in flour and cook 20–30 seconds, stirring constantly.
6) Add tomatoes and tomato paste.
7) Pour in chicken stock and add bay leaves.
8) Bring to boil, then reduce heat and simmer partially covered 20 minutes.
9) Remove bay leaves.
10) Blend until smooth with immersion blender.
11) Strain to remove fibers and skins for refined texture.
12) Reheat and stir in coconut milk and shredded chicken.
13) Finish with lime juice and adjust seasoning.
14) Garnish with chopped cilantro.`
},
{
  id: 50,
  name: "Mushroom & Farro Soup",
  category: "Soup",
  tags: ["Soup", "Hot Hold"],
  ingredients: `
Base & Aromatics
- ½ cup butter or olive oil (4 oz)
- 3 cups yellow onion, small dice
- 1½ cups celery, small dice
- 1½ cups carrot, small dice
- 2 tablespoons garlic, minced
- 1 tablespoon fresh thyme
- 2 bay leaves

Mushrooms
- 4 pounds mixed mushrooms
- ½ cup sherry wine

Farro & Stock
- 2 cups pearled farro
- 5 quarts stock
`,
  instructions: `
1) Sauté base.
2) Add mushrooms and brown.
3) Deglaze with sherry.
4) Add farro and stock.
5) Simmer 40–45 minutes.
6) Finish with cream and parsley.
`,
},


{
  id: 51,
  name: "Mushroom Barley Soup (2 Gallons)",
  category: "Soup",
  tags: ["Contains Gluten", "Vegetarian Optional", "Dairy Optional", "Hot Hold", "Make Ahead"],
  ingredients: `- 3 lb mushrooms (cremini, button, shiitake), sliced
- 1/2 cup olive oil or butter (4 oz)
- 2 lb onions, diced
- 1 lb carrots, diced
- 1 lb celery, diced
- 6 cloves garlic, minced
- 2 tbsp tomato paste (optional)
- 2 1/2 gallons beef or vegetable stock (start with 2 gallons; adjust as barley absorbs)
- 1 lb pearl barley (~2 1/2 cups)
- 3 bay leaves
- 2 tsp dried thyme (or 3–4 sprigs fresh)
- 2 tsp freshly ground black pepper
- 1/2 cup soy sauce or Worcestershire (optional but recommended)
- Salt to taste
- 1/2 cup chopped parsley (garnish)`,
  instructions: `1) Heat oil or butter in large stockpot.
2) Add mushrooms and sauté 10–12 minutes until browned and moisture evaporates.
3) Remove half of mushrooms and reserve for garnish.
4) Add onions, carrots, and celery; cook 8–10 minutes until softened.
5) Stir in garlic and tomato paste; cook 1–2 minutes.
6) Add stock (start with 2 gallons), barley, bay leaves, thyme, black pepper, and soy sauce/Worcestershire.
7) Bring to boil, then reduce to simmer.
8) Cook uncovered 45–60 minutes, stirring occasionally, until barley is tender.
9) Add additional stock or water as needed to maintain proper consistency.
10) Remove bay leaves.
11) Stir reserved mushrooms back in.
12) Adjust seasoning with salt and pepper.
13) Garnish with chopped parsley before service.`
},

{
  id: 52,
  name: "Roasted Tomato & Banana Pepper Soup (3 Gallons)",
  category: "Soup",
  tags: ["Vegetarian Optional", "Dairy Optional", "Gluten Free", "Hot Hold", "Make Ahead"],
  ingredients: `- 1/2 cup olive oil (divided)
- 8 lb ripe tomatoes (Roma or plum), halved
- 3 lb fresh banana peppers, seeded and sliced
- 4 medium onions (~2 lb), sliced
- 12 cloves garlic, peeled
- 3 tbsp tomato paste
- 3 tbsp smoked paprika
- 3 tbsp sugar
- 3 gallons vegetable or chicken stock
- 3 bay leaves
- 1 1/2 cups heavy cream (optional)
- Juice of 4 lemons (~1/2 cup)
- 1/2 cup fresh basil, chopped
- Salt and black pepper to taste`,
  instructions: `1) Preheat oven to 400°F.
2) Toss tomatoes, banana peppers, onions, and garlic with half the olive oil.
3) Roast 25–30 minutes until caramelized.
4) In large stockpot, heat remaining oil.
5) Add tomato paste and smoked paprika; cook 2 minutes to bloom.
6) Add roasted vegetables, sugar, stock, and bay leaves.
7) Bring to gentle simmer; cook 25–30 minutes.
8) Remove bay leaves.
9) Purée until smooth with immersion blender.
10) Optional: pass through chinois for refined texture.
11) Stir in cream (if using), lemon juice, and basil.
12) Adjust seasoning with salt and black pepper.
13) Hold hot for service or chill rapidly for storage.`
},
{
  id: 53,
  name: "Spiced Chickpea & Chorizo Soup (2 Gallons)",
  category: "Soup",
  tags: ["Pork", "Gluten Free", "Hot Hold", "Make Ahead",],
  ingredients: `- 3 lb Spanish chorizo, small dice
- 1 cup olive oil (as needed)
- 3 lb yellow onions, diced
- 2 lb red bell peppers, diced
- 1 lb carrots, diced
- 1 lb celery, diced
- 1/2 cup garlic, minced
- 1/2 cup tomato paste
- 2 qt roasted tomatoes, crushed
- 1 gallon chicken stock
- 2 qt vegetable stock (or use all chicken stock)
- 4 qt chickpeas, cooked and drained (~8 lb cooked or 3 #10 cans drained)
- 2 tbsp smoked paprika
- 1 tbsp ground cumin
- 1 tbsp ground coriander
- 2 tsp chili flakes (optional)
- 2 tbsp sherry vinegar (or red wine vinegar)
- Salt and black pepper to taste`,
  instructions: `1) In large stockpot or tilt skillet, render chorizo until fat releases and meat begins to crisp. Remove and reserve.
2) Add olive oil if needed; sauté onions, peppers, carrots, and celery ~8 minutes until softened.
3) Add garlic; cook until fragrant.
4) Stir in tomato paste and cook 2–3 minutes to deepen flavor.
5) Add roasted tomatoes, stocks, and spices.
6) Bring to simmer.
7) Stir in chickpeas; simmer 20–25 minutes.
8) Return chorizo to pot; simmer additional 10 minutes.
9) Stir in sherry vinegar.
10) Adjust seasoning with salt and black pepper.
11) Hold hot for service or cool rapidly for storage.`,
},
{
  id: 54,
  name: "Spicy Ground Pork & Potato Soup (3 Gallons)",
  category: "Soup",
  tags: ["Pork", "Gluten Free", "Hot Hold", "Make Ahead"],
  ingredients: `- 10 lb ground pork
- 1/2 cup olive oil (or rendered pork fat)
- 4 large onions (~2 lb), diced
- 4 red bell peppers (~2 lb), diced
- 12 cloves garlic (~3 oz), minced
- 6 tbsp smoked paprika (sweet + hot blend if possible)
- 2 tbsp ground cumin
- 2 tsp crushed red pepper flakes (adjust heat)
- 1 tbsp black pepper
- 1 gallon crushed tomatoes (~#10 can)
- 2 gallons pork, chicken, or vegetable stock
- 5 lb Yukon gold potatoes, 1/2-inch dice
- 2 bunches kale or 2 medium cabbages (~3 lb), chopped
- 2 bay leaves
- Salt to taste (start ~3 tbsp kosher, adjust)
- 1/4 cup sherry vinegar`,
  instructions: `1) Heat oil in tilt skillet or large stockpot.
2) Add ground pork, season lightly with salt, and cook until browned and crumbled. Remove excess fat if needed.
3) Add onions, peppers, and garlic; cook ~10 minutes until softened.
4) Stir in smoked paprika, cumin, chili flakes, and black pepper; cook 1–2 minutes to bloom.
5) Add crushed tomatoes, stock, potatoes, and bay leaves.
6) Bring to boil, then reduce to simmer 30–35 minutes until potatoes are tender.
7) Stir in kale or cabbage; cook 10 minutes until wilted but vibrant.
8) Remove bay leaves.
9) Adjust salt and finish with sherry vinegar.
10) Hold hot for service or cool rapidly for storage.`,
  notes: `Yield: approx. 3 gallons (384 oz)
Portions: ~48 servings (8 oz) or ~60 servings (6 oz starter)`
},
{
  id: 55,
  name: "Stuffed Pepper Soup (2 Gallons)",
  category: "Soup",
  tags: ["Beef", "Contains Gluten Optional", "Hot Hold", "Make Ahead"],
  ingredients: `- 3 lb ground beef (80/20)
- 1/4 cup olive oil (or rendered fat)
- 2 cups onion, small dice
- 2 cups green bell pepper, small dice
- 1 1/2 cups red bell pepper, small dice
- 3 tbsp garlic, minced
- 2 tsp salt
- 1 tsp black pepper
- 1 tbsp paprika
- 1 tbsp Italian seasoning or dried oregano
- 2 tbsp tomato paste
- 2 #10 cans diced tomatoes
- 3 qt beef stock
- 1 cup long-grain rice (uncooked) or 2 cups cooked rice
- 2 bay leaves
- 2 tsp sugar
- Splash Worcestershire (optional)
- Chopped parsley (garnish)
- Optional: Parmesan for service`,
  instructions: `1) Heat oil in large rondeau over medium-high heat.
2) Add ground beef and cook until browned, breaking apart. Drain excess fat if needed.
3) Add onions and peppers; sauté 5–7 minutes until softened.
4) Stir in garlic, salt, pepper, paprika, and herbs; cook 1 minute.
5) Add tomato paste and cook briefly to caramelize.
6) Add diced tomatoes, beef stock, sugar, bay leaves, and Worcestershire.
7) Bring to simmer.
8) Add rice and cook 20–25 minutes (longer if raw), stirring occasionally to prevent sticking.
9) Remove bay leaves.
10) Adjust seasoning with salt, pepper, and optional splash of vinegar or lemon.
11) Garnish with chopped parsley and optional Parmesan.`,
  notes: `Yield: approx. 2 gallons
Portions: 25–30 servings (8 oz ladle)
Rice will continue absorbing liquid during hold; add stock as needed when reheating.`
},
{
  id: 56,
  name: "Sweet Potato Bisque with Curry & Coconut (~2 Gallons)",
  category: "Soup",
  tags: ["Vegan", "Gluten Free", "Hot Hold", "Make Ahead"],
  ingredients: `- 1/2 cup oil
- 2 lb onion, diced
- 6 cloves garlic, minced
- 2 tbsp fresh ginger, minced
- 8 lb sweet potatoes, peeled and diced
- 2 tbsp curry powder
- 5 qt vegetable stock
- 2 qt full-fat coconut milk
- 2 tbsp lime juice
- Salt and black pepper to taste
- Garnish: cilantro, toasted pepitas, or chili oil`,
  instructions: `1) Heat oil in large stockpot.
2) Add onion, garlic, and ginger; sweat until softened.
3) Add curry powder; toast 1 minute to bloom.
4) Add sweet potatoes and vegetable stock.
5) Bring to simmer and cook until potatoes are tender.
6) Purée until smooth.
7) Return to pot and stir in coconut milk and lime juice.
8) Adjust seasoning with salt and black pepper.
9) Hold hot for service or chill rapidly for storage.`,
  notes: `Yield: approx. 2 gallons
Portions: ~32 servings (8 oz)
Holds well; may thicken during hold — loosen with hot stock as needed.`
},
{
  id: 57,
  name: "Thai-Style Pumpkin Coconut Soup (4 Gallons)",
  category: "Soup",
  tags: ["Coconut", "Gluten Free Optional", "Hot Hold", "Make Ahead", "Vegan Optional"],
  ingredients: `- 1 cup neutral oil
- 2 qt diced yellow onions
- 1/2 cup minced garlic
- 1/4 cup minced fresh ginger
- Lemongrass (minced or bruised, amount to taste)
- 2 tbsp ground coriander
- 2 tsp ground cumin
- 2 tsp ground turmeric
- 2 tsp red pepper flakes
- 4 #10 cans pumpkin purée
- 1 gallon full-fat coconut milk
- 1 1/2 gallons vegetable or chicken stock
- 1/4 cup brown sugar
- 1/2 cup fish sauce (or soy sauce for vegan version)
- 1/2 cup lime juice
- 2 tbsp kosher salt (plus more to taste)
- Garnish: chili oil and toasted pumpkin seeds`,
  instructions: `1) Heat oil in large rondeau over medium heat.
2) Add onions and cook until translucent, about 8 minutes.
3) Add garlic, ginger, lemongrass, coriander, cumin, turmeric, and red pepper flakes; cook 2 minutes, stirring constantly.
4) Add pumpkin purée and cook 3 minutes to deepen flavor.
5) Whisk in coconut milk and stock until smooth.
6) Bring to simmer and cook 25–30 minutes.
7) Stir in brown sugar, fish sauce (or soy sauce), and lime juice.
8) Remove lemongrass.
9) Blend until smooth and creamy.
10) Adjust consistency with additional stock or water if needed.
11) Adjust seasoning with salt and lime.
12) Garnish with chili oil and toasted pumpkin seeds.`,
  notes: `Yield: approx. 4 gallons
Holds well in steam well.
For vegan version, use vegetable stock and soy sauce instead of fish sauce.`
},
{
  id: 58,
  name: "Tomato Basil Soup (Scrap Utilization Batch)",
  category: "Soup",
  tags: ["Dairy Optional", "Gluten Free Optional", "Hot Hold", "Make Ahead"],
  ingredients: `- 1 full 4–5 gallon bucket tomato scraps (ends & trim)
- 2 gallons chicken stock
- 2 onions, rough chopped
- 1/2 #10 can tomato paste
- 1 #5 can V-8 juice
- Heavy cream (to desired thickness)
- 1/2 six-pan chiffonade basil
- Salt to taste
- White pepper
- Black pepper
- Worcestershire
- Tabasco
- Maggi
- Lemon juice`,
  instructions: `1) In large stockpot or tilt skillet, combine tomato scraps, rough cut onions, and chicken stock.
2) Bring to boil, then simmer until onions are softened.
3) Purée with immersion blender or tabletop blender until smooth.
4) Strain through fine china cap (not chinois) and return liquid to pot.
5) Add tomato paste, basil, and V-8; purée again until fully incorporated.
6) Add heavy cream gradually until desired richness and thickness is reached.
7) Season with salt, white pepper, black pepper, Worcestershire, Tabasco, Maggi, and lemon juice to balance.
8) Simmer gently and hold hot for service.`,
  notes: `Utilizes tomato trim and reduces waste.
Straining through china cap maintains body while removing seeds/skins.
Add cream gradually — do not boil hard after cream addition.`
},
{
  id: 59,
  name: "Watermelon Gazpacho (4× Batch – 6–8 Quarts)",
  category: "Soup",
  tags: ["Vegan", "Gluten Free", "Cold Hold", "Make Ahead"],
  ingredients: `- 16 cups (1 gallon) diced watermelon
- 4 cups cucumber, peeled and diced
- 2 red bell peppers
- 1 cup red onion (or 3/4 cup shallot)
- 4 small garlic cloves
- 1/2 cup red wine or sherry vinegar
- 1/2 cup olive oil
- 2–3 tsp kosher salt (to taste)
- 1–2 jalapeños, chopped (optional)
- 1/2 cup packed fresh basil or mint (or split between both)
- Juice of 2 limes`,
  instructions: `1) Combine all ingredients in batches in high-speed blender.
2) Blend until very smooth (or leave slight texture if desired).
3) Optional: strain through chinois for refined texture.
4) Chill at least 2–3 hours before service.
5) Adjust salt, vinegar, and lime after chilling.
6) Garnish with basil chiffonade before serving.`,
  notes: `Yield: approx. 6–8 quarts.
Best served well chilled.
Flavor deepens after resting.
Excellent as 4 oz passed shooter for banquets.`
},
{
  id: 60,
  name: "White Chicken Chili (Large Batch)",
  category: "Soup",
  tags: ["Chicken", "Gluten Free", "Hot Hold", "Make Ahead"],
  ingredients: `- 1/3 six-pan minced garlic
- 1/2 pan each medium-diced onion, green bell pepper, yellow bell pepper
- 8–10 large jalapeños, diced
- 2 gallons chicken stock
- 1 gallon navy beans, soaked overnight (start with 2/3 full dry)
- 1/2 pan medium-diced cooked chicken
- 1 nine-pan cornmeal
- Cumin
- Chili powder
- Salt and black pepper
- Worcestershire
- Tabasco
- Cayenne pepper
- Chicken consommé base`,
  instructions: `1) In large stockpot or tilt skillet, sauté onions, peppers, garlic, and jalapeños with cumin and chili powder.
2) Add soaked beans and chicken stock.
3) Bring to boil, reduce to simmer, cook until beans are tender.
4) In separate skillet, cook cornmeal with some chicken stock until loose roux-like consistency forms and cornmeal is mostly dissolved.
5) Slowly stir cornmeal mixture into main soup until desired thickness is achieved.
6) Add diced cooked chicken.
7) Season with salt, black pepper, cumin, Worcestershire, Tabasco, cayenne, and chicken consommé base.
8) Simmer gently and hold hot for service.`,
  notes: `Cornmeal acts as thickener — stir constantly to avoid scorching.
Adjust thickness gradually; soup will thicken further on hold.
Holds well in steam well; loosen with stock if needed.`
},

{
  id: 61, 
  name: "Chive Sour Cream",
  category: "Banquet",
  tags: ["Cold Hold", "Dairy", "Banquet", "Sauce"],
  ingredients: `
- 6 cups sour cream
- 2 teaspoons onion powder
- 2 ounces lemon juice
- 2 tablespoons fresh chives, finely chopped
  `,
  instructions: `
1) In a mixing bowl, combine sour cream, onion powder, and lemon juice.
2) Fold in chopped chives.
3) Mix until fully incorporated and smooth.
4) Taste and adjust seasoning if needed.
5) Label, date, and store under refrigeration.
  `
},

{
  id: 62,
  name: "RGCC Olive Dip",
  category: "Banquet",
  tags: ["Cold Hold", "Dairy", "Vegetarian", "Banquet"],
  ingredients: `
- 1 lb cream cheese, softened
- 1 cup sour cream
- 1 1/2 cups Gordal olives, rough chopped
- 1/2 cup Kalamata olives, rough chopped
- 1 tablespoon minced garlic
- 2 tablespoons olive brine
- 1/2 teaspoon crushed red pepper (adjust to taste)
- 1 teaspoon smoked paprika
- 1 tablespoon fresh lemon juice
- Zest of 1 lemon
- 2 tablespoons fresh parsley, chopped
- 1 tablespoon fresh chives, chopped
- Fresh cracked black pepper, to taste
  `,
  instructions: `
1) In a mixer fitted with paddle attachment, whip cream cheese until smooth.
2) Add sour cream and mix until light and fully incorporated.
3) Fold in olives, garlic, olive brine, crushed red pepper, smoked paprika, lemon juice, and lemon zest.
4) Add chopped parsley and chives.
5) Season with cracked black pepper and adjust salt if needed.
6) Chill at least 2 hours before service to allow flavors to develop.
7) Garnish with a drizzle of olive oil, extra herbs, and a pinch of smoked paprika before serving.
  `,
  notes: `
Rustic texture preferred — avoid overmixing olives.
Holds 4–5 days under refrigeration.
Excellent with grilled focaccia or flatbread.
  `
},

{
  id: 63, 
  name: "RGCC French Onion Dip",
  category: "Banquet",
  tags: ["Cold Hold", "Dairy", "Banquet"],
  ingredients: `
- 2 tablespoons canola oil
- 3 cups yellow onions, small dice
- 1 teaspoon kosher salt
- 1 teaspoon sugar (optional, for caramelization)
- 1 tablespoon Worcestershire sauce
- 1 teaspoon beef base
- 1 tablespoon dry sherry
- 3 cups sour cream
- 1 cup mayonnaise
- 1 teaspoon onion powder
- 1 tablespoon fresh lemon juice
- 1 tablespoon fresh chives, finely chopped
- Fresh cracked black pepper, to taste
  `,
  instructions: `
1) Heat oil over medium-low heat.
2) Add onions, salt, and sugar. Cook low and slow 25–35 minutes until deeply caramelized and jammy.
3) Add Worcestershire, beef base, and dry sherry. Cook 1 minute to reduce.
4) Remove from heat and cool completely.
5) In a mixing bowl, combine sour cream, mayonnaise, and onion powder.
6) Fold in cooled onion mixture and lemon juice.
7) Season with cracked black pepper and adjust salt if needed.
8) Finish with chopped chives.
9) Chill at least 2 hours before service.
10) Label, date, and store under refrigeration.
  `,
  notes: `

  `,
},
{
  id: 64,
  name: "Cheesy Hash Browns",
  category: "Saute",
  tags: ["Brunch", "Banquet", "Hot Hold", "Vegetarian", "Gluten Free"],
  ingredients: `
- 20 lb shredded hash browns, thawed and thoroughly drained
- 4 1/2 quarts heavy cream
- 3 cups yellow onion, fine dice
- 2 tablespoons kosher salt (adjust to taste)
- 2 teaspoons fresh cracked black pepper
- 1 tablespoon Dijon mustard
- 1 tablespoon fresh lemon juice
- 1 cup chopped fresh parsley
- 6 1/2 cups shredded smoked Gouda
- 1 cup finely grated Parmesan
  `,
  instructions: `
1) Sweat diced onion over medium heat until softened and translucent. Do not brown. Cool slightly.
2) In large mixing container, combine heavy cream, salt, pepper, Dijon, lemon juice, parsley, smoked Gouda, and Parmesan.
3) Fold in cooled onions.
4) Add well-drained hash browns and mix thoroughly but gently.
5) Divide evenly into three greased 2" hotel pans.
6) Bake uncovered at 350°F (high fan) for 30–35 minutes until set and lightly golden.
7) Rest 10–15 minutes before service.
8) Taste and adjust seasoning before service.
  `,
  notes: `
Drain hash browns extremely well to prevent excess moisture.
Smoked Gouda provides primary flavor; Parmesan reinforces structure and seasoning.
Raw hold: 2 days refrigerated.
Cooked hold: 1 service.
  `
},
{
  id: 1004, // adjust ID
  name: "RGCC House Ranch Dressing",
  category: "Dressing",
  tags: ["Cold Hold", "Dairy", "Banquet", "Dressing"],
  ingredients: `
- 2 ranch seasoning packets
- 1 gallon mayonnaise
- 1 gallon buttermilk
  `,
  instructions: `
1) Combine mayonnaise and buttermilk in large mixing bowl.
2) Add ranch seasoning packets.
3) Whisk until fully incorporated and smooth.
4) Taste for consistency and adjust with additional buttermilk if needed.
5) Label, date, and store under refrigeration.
  `,
  notes: `
Yield: 2 gallons.
Hold refrigerated.
Shake or stir before service.
  `
},
{
  id: 1005,
  name: "Balsamic Marinated Figs (Piggy Fig Pizza)",
  category: "Pizza",
  tags: ["Vegetarian", "Gluten Free", "Cold Hold", "Garnish"],
  ingredients: `
- 1 lb Black Mission figs, cleaned and quartered
- 2 cups water
- 1/2 cup balsamic vinegar
- 1 cup granulated sugar
- Pinch kosher salt
  `,
  instructions: `
1) In a saucepan, combine water, balsamic vinegar, sugar, and salt.
2) Bring to a boil, then reduce to a gentle simmer.
3) Add figs and simmer 8–10 minutes until slightly softened but still holding shape.
4) Remove from heat and cool in liquid.
5) Once cooled, strain figs lightly — reserve syrup for brushing pizza if desired.
6) Label, date, and store under refrigeration.
  `,
  notes: `
Shelf life: 5 days refrigerated.
Figs should be lightly glazed, not swimming in syrup.
For pizza, drain well before topping to avoid excess moisture.
Reserved syrup can be reduced and brushed lightly after bake.
  `
},
{
  id: 1006,
  name: "Lemon Beurre Blanc (Stabilized for Service)",
  category: "Saute",
  tags: ["Sauce", "Banquet", "Gluten Free", "Hot Hold"],
  ingredients: `
- 1 cup shallots, finely minced
- 1 tablespoon whole black peppercorns, lightly crushed
- 1 bay leaf
- 3 thyme sprigs
- 12 ounces dry white wine
- 6 ounces fresh lemon juice
- 1 cup heavy cream
- 3 pounds cold unsalted butter, cubed
- Kosher salt, to taste
  `,
  instructions: `
1) In sauce pot, combine shallots, peppercorns, bay leaf, thyme, white wine, and lemon juice.
2) Bring to simmer and reduce until almost dry (au sec), leaving just a few tablespoons of liquid.
3) Add heavy cream and simmer gently until slightly thickened and reduced by about one-third.
4) Lower heat to very low.
5) Begin mounting cold butter a few cubes at a time, whisking constantly until emulsified.
6) Continue adding butter gradually while maintaining gentle heat.
7) Once fully mounted and smooth, strain through fine sieve.
8) Adjust seasoning with kosher salt.
9) Hold warm (135–145°F), do not boil.
  `,
  notes: `
Cream provides light stabilization for 3–4 hour service.
Do not exceed 150°F or sauce may break.
If sauce loosens, whisk briefly to re-emulsify.
If breaking begins, whisk in 1 tablespoon cold water.
  `
},
{
  id: 1007,
  name: "Tortilla Chip Seasoning",
  category: "Dry Mix / Seasoning",
  tags: ["GF", "Vegan", "Dry Storage", "Pantry"],
  ingredients: `
1 cup Salt
1 cup Chili Powder
1 cup Ground Cumin
1 cup Garlic Powder
  `,
  instructions: `
1. Combine salt, chili powder, ground cumin, and garlic powder in a large mixing bowl.
2. Whisk thoroughly until evenly blended.
3. Taste and adjust seasoning if necessary.
4. Transfer to an appropriate storage container.
5. Label, date, and store in a dry area.
  `
},
{
  id: 1008,
  name: "Raspberry Vinaigrette",
  category: "Dressing",
  tags: ["GF", "Vegetarian", "Banquet", "Pantry"],
  ingredients: `
1 lb IQF Raspberries
1 cup Brown Sugar
1 1/2 cups Raspberry Vinegar
2 Tbsp Dijon Mustard
1/2 cup Minced Shallots
2 Tbsp Chopped Fresh Basil
1 Tbsp Kosher Salt
1 tsp Black Pepper
4 cups Canola Oil
2 Tbsp Fresh Lemon Juice
  `,
  instructions: `
1. In a saucepan, combine IQF raspberries and brown sugar. Cook over medium heat until berries break down and sugar dissolves (5–7 minutes).
2. Add raspberry vinegar and simmer 2–3 minutes more.
3. Remove from heat and blend until smooth using an immersion blender.
4. Strain through a chinois for a smooth texture. Cool completely.
5. In a mixing bowl, combine raspberry base, Dijon mustard, shallots, basil, salt, pepper, and lemon juice.
6. Slowly whisk in canola oil until fully emulsified.
7. Taste and adjust seasoning if necessary.
8. Transfer to appropriate container, label, date, and refrigerate.
  `
},
{
  id: 1009,
  name: "Blue Cheese Dressing",
  category: "Dressing",
  tags: ["Vegetarian", "Cold Prep", "Sauces", "Expo"],
  ingredients: `
2 qt Mayonnaise
0.5 lb Sour Cream
0.5 cup Chopped Parsley
2 Tbsp Lemon Juice
1.5 tsp Garlic Powder
1.5 tsp Celery Seed
1 tsp Salt
1 tsp Ground White Pepper
1 Tbsp Worcestershire Sauce
0.5 cup Shredded Parmesan
2.5 lb Blue Cheese Crumbles
3.5 cups Buttermilk
  `,
  instructions: `
1. In a large mixing bowl, combine mayonnaise, sour cream, and buttermilk. Whisk until smooth.
2. Add lemon juice, Worcestershire sauce, garlic powder, celery seed, salt, and white pepper. Mix thoroughly.
3. Fold in parsley, shredded Parmesan, and blue cheese crumbles.
4. Whisk gently until fully incorporated but still slightly chunky.
5. Taste and adjust seasoning as needed.
6. Transfer to appropriate container, label, date, and refrigerate.
  `
},
{
  id: 1010,
  name: "Tartar Sauce",
  category: "Sauces",
  tags: ["Cold Prep", "Vegetarian"],
  ingredients: `
4 cups Mayonnaise
1 cup Cornichons
2/3 cup Capers
1 cup Minced Shallots
4 tsp Dijon Mustard
1/3 cup Chopped Parsley
1/2 cup Chopped Chives
1/2 cup Chopped Dill
4 tsp Lemon Juice
2 tsp Ground White Pepper
1/2 cup Buttermilk
  `,
  instructions: `
1. Finely chop parsley, chives, dill, and shallots by hand.
2. In a Robot Coupe, pulse cornichons and capers until finely chopped but not pureed.
3. In a large mixing bowl, combine mayonnaise, Dijon mustard, lemon juice, white pepper, and buttermilk.
4. Fold in processed cornichons, capers, shallots, and fresh herbs.
5. Mix until evenly incorporated.
6. Taste and adjust seasoning as needed.
7. Transfer to appropriate container, label, date, and refrigerate.
  `
},
{
  id: 1011,
  name: "Blackening Seasoning",
  category: "Dry Mix / Seasoning",
  tags: ["GF", "Pantry"],
  ingredients: `
1 1/2 cups Sweet Paprika
1/2 cup Smoked Paprika
1/2 cup Kosher Salt
1/2 cup Garlic Powder
1/2 cup Onion Powder
1/2 cup Ground Black Pepper
1/4 cup Cayenne Pepper
1/4 cup Dried Thyme
1/4 cup Dried Oregano
2 Tbsp Ground Fennel Seed
2 Tbsp Ground Celery Seed
2 Tbsp Brown Sugar (optional)
  `,
  instructions: `
1. Combine all ingredients in a large mixing bowl.
2. Whisk thoroughly until evenly blended and evenly distributed.
3. Taste on a small seared piece of protein and adjust salt or heat if necessary.
4. Transfer to an airtight container.
5. Label, date, and store in dry storage.
  `
},
 {
  id: 1012,
  name: "Basil Balsamic Vinaigrette",
  category: "Dressing",
  tags: ["GF", "Vegetarian", "Banquet", "Cold Prep"],
  ingredients: `
2 cups Fresh Basil, destemmed and packed
2 cups White Balsamic Vinegar
1 cup Dijon Mustard
2 Shallots, chopped
1 Tbsp Kosher Salt
2 tsp Ground Black Pepper
3 1/4 cups Sunflower Oil
3/4 cup Olive Oil
  `,
  instructions: `
1. In a large Cambro, combine basil, white balsamic vinegar, Dijon mustard, chopped shallots, salt, and black pepper.
2. Using an immersion blender, blend until smooth.
3. While blending, slowly stream in sunflower oil followed by olive oil until fully emulsified.
4. Taste and adjust seasoning if necessary.
5. Transfer to appropriate container, label, date, and refrigerate.
  `
},
 {
  id: 1013,
  name: "Drunken Cherries",
  category: "BAR",
  tags: ["Vegetarian", "Cold Prep", "Pantry"],
  ingredients: `
1.5 cups Water
3 Cinnamon Sticks
1.5 tsp Ground Nutmeg
1.5 cups Sugar
3 Lemons, juice and zest
3 Tbsp Vanilla Paste
3/4 tsp Salt
3 lb Frozen Cherries
3 cups Luxardo Maraschino Liqueur
  `,
  instructions: `
1. In a medium saucepan over medium heat, combine water, cinnamon sticks, nutmeg, sugar, lemon juice and zest, vanilla paste, and salt.
2. Bring to a simmer, then reduce heat to low and cook for 5 minutes until slightly reduced.
3. Add frozen cherries and return to a simmer. Cook for 7 minutes until cherries are softened.
4. Remove from heat and discard cinnamon sticks.
5. Stir in Luxardo Maraschino liqueur.
6. Taste and adjust if necessary.
7. Transfer to appropriate container, label, date, and refrigerate.
  `
},
 {
  id: 1014,
  name: "Sichuan Numbing Oil",
  category: "Sauces",
  tags: ["GF", "Pantry", "Hot Prep"],
  ingredients: `
3 quarts Salad Oil (plus 3 cups reserved for initial fry)
10 Shallots, minced
20 Garlic Cloves, minced
100 g Fresh Ginger, minced
5 Red Chilies, sliced
8 Whole Star Anise
1/2 cup Chili Flakes
1/2 cup Sichuan Peppercorns, roughly crushed
1/2 cup Tomato Paste
3 Tbsp + 1 tsp Black Sesame Seeds
3 Tbsp + 1 tsp White Sesame Seeds

1/2 cup Sesame Oil
1/2 cup Soy Sauce
4 tsp Sichuan Chili Flake
4 tsp Salt
8 tsp Chili Powder
2 tsp Minced Ginger (reserved from above)
2 tsp Minced Garlic (reserved from above)
2 tsp Minced Shallot (reserved from above)
  `,
  instructions: `
1. In a bowl, combine sesame oil, soy sauce, Sichuan chili flake, salt, chili powder, and the reserved minced ginger, garlic, and shallot. Set aside.
2. Toast black and white sesame seeds lightly in a dry pan until fragrant. Set aside.
3. In a large pot, heat 3 cups of salad oil over medium heat.
4. Add shallots, garlic, ginger, red chilies, star anise, chili flakes, and crushed Sichuan peppercorns. Lightly fry for 5 minutes until aromatic but not browned.
5. Add tomato paste and toasted sesame seeds. Cook for 2 minutes, stirring constantly.
6. Pour in remaining salad oil. Reduce heat to low and simmer gently for 10 minutes.
7. Remove from heat.
8. Stir in reserved sesame oil and soy sauce mixture.
9. Cool completely before transferring to appropriate container.
10. Label, date, and store properly.
  `
},
 {
  id: 1015,
  name: "Masala Khichdi",
  category: "Starch / Vegetarian Entree",
  tags: ["GF", "Vegetarian", "Hot Prep"],
  ingredients: `
1/4 cup Clarified Butter (Ghee)
4 Bay Leaves
1 tsp Cardamom
1 (4-inch) Cinnamon Stick
6 Cloves
4 tsp Cumin
1 pinch Asafetida

1 tsp Turmeric
1/4 tsp Cayenne Pepper
2 tsp Chili Powder
2 tsp Garam Masala
4 tsp Salt

1 Bell Pepper, diced
2 Large Onions, diced
4 Jalapeños, seeded and diced
2 Large Tomatoes, diced
2 tsp Minced Garlic
2 tsp Minced Ginger

2 cups Basmati Rice, washed and drained
2 cups Moong Dal, washed and drained
10 cups Water
  `,
  instructions: `
1. In a large pot over medium heat, melt ghee. Add bay leaves, cardamom, cinnamon stick, cloves, cumin, and asafetida. Sauté for 1 minute until aromatic.
2. Add bell pepper, onions, jalapeños, tomatoes, garlic, and ginger. Sauté until tomatoes begin to break down.
3. Add turmeric, cayenne, chili powder, garam masala, and salt. Sauté for 1 minute.
4. Add washed basmati rice and washed moong dal. Sauté for 1 minute, stirring to coat.
5. Add water and bring to a low boil. Reduce heat to a simmer, cover, and cook for 20 minutes.
6. Remove from heat and let stand covered for 10 minutes.
7. For service prep, spread onto sheet trays to cool quickly. Store properly.
  `
},
 {
  id: 1017,
  name: "Apple Cabbage Slaw (Full Batch)",
  category: "Pantry",
  tags: ["Vegetarian", "Cold Prep"],
  ingredients: `
3 Heads Green Cabbage, shredded
3 Apples, julienned
4–5 Jalapeños, seeded and diced
5 cups Mayonnaise
1/2 cup Dijon Mustard
4 Tbsp Whole Grain Mustard
1 cup Apple Cider Vinegar
2/3 cup Sugar
1 cup Carrots, shredded
1 1/2 Tbsp Celery Seeds
1/2 tsp Cayenne Pepper
1 cup Fresh Mixed Herbs (Parsley, Cilantro, Dill, Chives)
Salt and Pepper to taste
  `,
  instructions: `
1. Shred cabbage and carrots.
2. Julienne apples directly into apple cider vinegar to prevent oxidation.
3. In a large mixing bowl, combine cabbage, carrots, jalapeños, mayonnaise, Dijon mustard, whole grain mustard, sugar, celery seeds, cayenne, and fresh herbs.
4. Add apples and vinegar mixture.
5. Mix thoroughly until evenly coated.
6. Season with salt and pepper to taste.
7. Cover and refrigerate.
  `
},
{
  id: 1018,
  name: "Apple Cabbage Slaw (4-Cup Batch)",
  category: "Pantry",
  tags: ["Vegetarian", "Cold Prep"],
  ingredients: `
3 cups Green Cabbage, shredded
1/2 Apple, julienned
1 tsp Jalapeño, seeded and finely diced
1/3 cup Mayonnaise
1 tsp Dijon Mustard
1 tsp Whole Grain Mustard
1 Tbsp Apple Cider Vinegar
2 tsp Sugar
2 Tbsp Carrots, shredded
1/2 tsp Celery Seeds
Pinch Cayenne Pepper
2 Tbsp Fresh Mixed Herbs, chopped
Salt and Pepper to taste
  `,
  instructions: `
1. Shred cabbage and carrots.
2. Julienne apple directly into apple cider vinegar.
3. In a mixing bowl, combine cabbage, carrots, jalapeño, mayonnaise, mustards, sugar, celery seeds, cayenne, and herbs.
4. Add apples and vinegar.
5. Mix thoroughly until evenly coated.
6. Season with salt and pepper to taste.
7. Chill before serving.
  `
},
{
  id: 1019,
  name: "Ricotta Gnocchi",
  category: "Pantry",
  tags: ["Vegetarian", "Pasta", "Hot Prep"],
  ingredients: `
2 lb Ricotta
1 1/2 cups Ground Parmesan
2 Whole Eggs
2 Egg Yolks
2 Tbsp Truffle Oil
3 1/2 cups All-Purpose Flour (plus extra as needed)
Salt and Pepper to taste
Fresh Nutmeg to taste
  `,
  instructions: `
1. In a large bowl or on a clean work surface, combine flour, salt, pepper, and nutmeg.
2. Form a well in the center.
3. Add ricotta, Parmesan, whole eggs, egg yolks, and truffle oil into the well.
4. Using a circular sweeping motion, gradually incorporate the flour into the wet ingredients, similar to making fresh pasta dough.
5. Mix gently until just smooth. Do not overwork. Add additional flour only if dough is too wet or sticky.
6. Wrap and let rest 30 minutes to 1 hour before rolling and shaping.
7. Roll into ropes, cut into desired size, and dust lightly with flour.
  `
},
 {
  id: 1020,
  name: "Cashew Green Chutney",
  category: "Sauces",
  tags: ["Vegetarian", "GF", "Cold Prep"],
  ingredients: `
3/4 cup Whole Raw Unsalted Cashews
1/2 cup Boiling Water
1 bunch Fresh Cilantro
3 Scallions (white and green parts)
1 Chili, destemmed and partially deseeded
1 Tbsp Brined Green Peppercorns, drained
Zest of 1 Lime
2 Tbsp Fresh Lime Juice
Salt to taste
  `,
  instructions: `
1. Bring 1/2 cup water to a boil. Remove from heat and pour over cashews.
2. Soak cashews for 15 minutes to soften.
3. Add soaked cashews (with soaking liquid), cilantro, scallions, chili, green peppercorns, lime zest, and lime juice to a blender.
4. Blend until completely smooth.
5. Season with salt to taste.
6. Transfer to appropriate container, label, date, and refrigerate.
  `
},
 {
  id: 1021,
  name: "Duck Wonton Orange Sauce",
  category: "Sauces",
  tags: ["Hot Prep", "Pantry"],
  ingredients: `
2 cups Water
4 1/2 cups Orange Juice
2 cups Brown Sugar
3/4 cup Maple Syrup
3/4 cup Rice Vinegar
18 Garlic Cloves, minced
2 Tbsp Fresh Ginger, minced

1 1/2 cups Soy Sauce
2 Tbsp Sesame Oil

6 Tbsp Cornstarch
3/4 cup Water (for slurry)
  `,
  instructions: `
1. In a saucepan, combine water, orange juice, brown sugar, maple syrup, rice vinegar, garlic, and ginger.
2. Bring to a boil over medium heat.
3. Add soy sauce and sesame oil. Stir to combine.
4. In a separate bowl, whisk together cornstarch and 3/4 cup water to form a slurry.
5. Slowly whisk slurry into simmering sauce.
6. Bring back to a boil and cook until thickened.
7. Remove from heat.
8. Transfer to appropriate container, label, date, and refrigerate.
  `
},
{
  id: 1022,
  name: "Hazelnut Romesco",
  category: "Sauces",
  tags: ["Vegetarian", "GF", "Cold Prep"],
  ingredients: `
1/2 cup Olive Oil
10 Garlic Cloves
3 Roasted Red Peppers, peeled and seeded
4 Tomatoes, diced
1/2 Tbsp Crushed Red Pepper
3 Slices Sourdough Bread
1 cup Red Wine
1/2 cup Hazelnuts, toasted
2 Tbsp Honey
Salt and Pepper to taste
  `,
  instructions: `
1. Add olive oil, garlic, roasted red peppers, tomatoes, crushed red pepper, sourdough bread, red wine, hazelnuts, and honey to a Vitaprep.
2. Blend until smooth.
3. Season with salt and pepper to taste.
4. Transfer to appropriate container, label, date, and refrigerate.
  `
},
{
  id: 1023,
  name: "Hot Honey Harissa",
  category: "Sauces",
  tags: ["Pantry", "Hot Prep"],
  ingredients: `
1 gallon Honey
2 cups Sweet Chili Glaze
2 cups Harissa (adjust slightly to taste)
  `,
  instructions: `
1. In a large pot, combine honey, sweet chili glaze, and harissa.
2. Bring to a gentle boil over medium heat, stirring to fully incorporate.
3. Reduce heat and simmer briefly until smooth and evenly blended.
4. Taste and adjust harissa if additional heat is desired.
5. Remove from heat.
6. Transfer to appropriate container, label, date, and store.
  `,
},

 {
  id: 1024,
  name: "Pistachio Butter",
  category: "Sauces",
  tags: ["Vegetarian", "GF", "Cold Prep"],
  ingredients: `
1 cup Pistachios, lightly toasted
1/2 cup Water
1 Tbsp Red Wine Vinegar
1 tsp Kosher Salt
3 Tbsp Olive Oil
  `,
  instructions: `
1. Add toasted pistachios to a Vitaprep or food processor and blend into a fine dust.
2. While blending, add water, red wine vinegar, and kosher salt.
3. Stop and scrape down sides as needed.
4. Continue blending while slowly streaming in olive oil.
5. Blend until smooth and emulsified.
6. Adjust seasoning if necessary.
7. Transfer to appropriate container, label, date, and refrigerate.
  `,
},
{
  id: 1100,
  name: "Pizza Dough (Full Batch)",
  category: "Pizza",
  tags: ["Baked", "Dough", "Pizza", "Yeast"],
  ingredients: `
5960 g Bread Flour
95 g Salt
21 g Yeast
1419 g Poolish
236 g Olive Oil
1576 g Ice
1760 g Water
156 g Sugar
  `,
  instructions: `
1. Add olive oil, poolish, ice, water, and salt to the bottom of the mixer bowl.
2. Add sugar, yeast, and bread flour on top.
3. Mix with dough hook attachment for 23 minutes on speed 1.
4. Portion dough into 9 oz balls.
5. Place 12 dough balls per dough box.
6. Proof at room temperature for 2 hours before use.
7. Store in cooler until needed.
  `,
},
{
  id: 1026,
  name: "Pizza Dough (Half Batch)",
  category: "Pizza",
  tags: ["Baked", "Dough", "Pizza", "Yeast"],
  ingredients: `
2980 g Bread Flour
47.5 g Salt
10.5 g Yeast
709.5 g Poolish
118 g Olive Oil
788 g Ice
880 g Water
78 g Sugar
  `,
  instructions: `
1. Add olive oil, poolish, ice, water, and salt to the bottom of the mixer bowl.
2. Add sugar, yeast, and bread flour on top.
3. Mix with dough hook attachment for 23 minutes on speed 1.
4. Portion dough into 9 oz balls.
5. Place 12 dough balls per dough box.
6. Proof at room temperature for 2 hours before use.
7. Store in cooler until needed.
  `,
},
{
  id: 1102,
  name: "Pizza Dough (Quarter Batch)",
  category: "Pizza",
  tags: ["Baked", "Dough", "Pizza", "Yeast"],
  ingredients: `
1490 g Bread Flour
23.75 g Salt
5.25 g Yeast
354.75 g Poolish
59 g Olive Oil
394 g Ice
440 g Water
39 g Sugar
  `,
  instructions: `
1. Add olive oil, poolish, ice, water, and salt to the bottom of the mixer bowl.
2. Add sugar, yeast, and bread flour on top.
3. Mix with dough hook attachment for 23 minutes on speed 1.
4. Portion dough into 9 oz balls.
5. Place 12 dough balls per dough box.
6. Proof at room temperature for 2 hours before use.
7. Store in cooler until needed.
  `,
},
{
  id: 100, // change if needed
  name: "Tzatziki",
  category: "Pantry",
  tags: ["Sauce", "Cold", "GF"],
  ingredients: `- 1 cucumber (peeled & deseeded) – reserve flesh for another use
- Cucumber peel & seeds (for juice)
- ½ cup capers, finely chopped
- ½ cup red onion, minced
- ½ cup tahini paste
- 2 quarts 10% Greek yogurt
- 1 bunch dill, picked and chopped`,
  instructions: `1. Mince cucumber peel and seeds, place in a china cap and allow juice to drain into a bowl.
2. In a mixing bowl, combine yogurt, tahini, capers, red onion, and dill.
3. Mix until fully incorporated.
4. Season with salt, pepper, and lemon juice.
5. Slowly add reserved cucumber juice until desired consistency is reached.`,
  notes: `Yield: approx. 3 quarts.
Bright, herb-forward tzatziki with added depth from tahini and capers. Adjust acidity and consistency at finish.`
},
,{
  id: 1032,
  name: "Wasabi Cucumber Aioli",
  category: "Sauce",
  tags: ["Cold", "GF", "Sauce"],
  ingredients: `- 1 qt mayo
- 3–4 TB wasabi powder
- 3 TB cold water
- 1 English cucumber
- 2 tsp rice vinegar
- 1 tsp soy sauce
- 1 Tbsp yuzu juice
- 1 tsp kosher salt`,

  instructions: `1. Bloom the wasabi:
- Mix wasabi powder with cold water into a paste.
- Let sit 5 minutes.

2. Prep cucumber properly:
- Grate cucumber.
- Salt lightly and let sit 5–10 minutes.
- Squeeze VERY well in a towel.

3. Mix:
- Combine mayo, wasabi paste, cucumber, rice vinegar, soy sauce, and yuzu juice.
- Season with kosher salt.
- Taste and adjust heat as needed.`,

  notes: `Yield: approx. 1 quart.

Important:
Do not overdo cucumber.
Use about 1/2 to 3/4 cup squeezed cucumber per quart.

Chef Note:
Properly squeezing cucumber is critical to avoid a watery aioli.`

}
,{
  id: 1033,
  name: "Crispy Tofu Seasoning",
  category: "Pantry",
  tags: ["GF", "Seasoning", "Vegan"],
  ingredients: `- 1 cup kosher salt
- 1/2 cup garlic powder
- 1/2 cup onion powder
- 1/3 cup smoked paprika
- 1/4 cup black pepper
- 3 tbsp cayenne
- 1/4 cup sugar`,

  instructions: `1. Combine all ingredients thoroughly.
2. Store in airtight container.
3. Use 2 tbsp seasoning per 8 oz box GF panko for crispy tofu breading.`,

  notes: `Bulk seasoning blend for crispy tofu application.
Balanced savory heat with slight sweetness for browning and flavor.`

},
{
  id: 1034,
  name: "Crispy Tofu Breading Procedure",
  category: "Pantry",
  tags: ["GF", "Vegan", "Procedure"],
  ingredients: `- Firm tofu
- GF flour
- White Magic seasoning
- Water
- 1 box (8 oz) GF panko
- 2 tbsp Crispy Tofu Seasoning`,

  instructions: `1. Press tofu:
- Cut tofu horizontally in half.
- Place in hotel pan.
- Cover with parchment and another hotel pan.
- Press 20 minutes.

2. Portion tofu:
- Cut 3 rows.
- Cut 4 squares from each row.
- Yield: 24 pieces per package.

3. Prepare breading:
- Mix GF panko with 2 tbsp Crispy Tofu Seasoning.
- Season GF flour with White Magic.

4. Bread tofu:
- Dredge tofu in seasoned GF flour.
- Dip into water slurry.
- Coat in seasoned GF panko mixture.

5. Fry until crisp and golden brown.`,

  notes: `Proper pressing is critical for texture and crispness.
Do not oversaturate tofu in slurry or breading may fall off.`

}
,{
  id: 1035,
  name: "Cherry Tomato Salad Vinaigrette",
  category: "Sauce",
  tags: ["Cold", "GF", "Vinaigrette"],
  ingredients: `- 1/4 cup soy sauce
- 1 cup sherry vinegar
- 1 Tbsp + 1 tsp sesame oil
- 2 cups salad oil`,

  instructions: `1. Combine soy sauce, sherry vinegar, and sesame oil in mixing bowl.
2. Slowly whisk in salad oil until fully emulsified.
3. Label and date before storing.`,

  notes: `Balanced vinaigrette for cherry tomato salad applications.
Light sesame flavor with bright acidity from sherry vinegar.`

}
,{
  id: 1036,
  name: "Chili Lime Sauce",
  category: "Sauce",
  tags: ["GF", "Vegan", "Sauce"],
  ingredients: `- 1 bottle sweet chili sauce
- 1/2 cup lime juice
- Zest of 3 limes
- 3 Tbsp soy sauce
- 2 Tbsp sriracha
- 2 Tbsp rice vinegar`,

  instructions: `1. Combine all ingredients in mixing bowl.
2. Whisk thoroughly until fully incorporated.
3. Label and date before storing.`,

  notes: `Sweet, bright, and lightly spicy finishing sauce for crispy tofu applications.
Adjust lime juice or sriracha as needed for balance.`

}
,{
  id: 1037,
  name: "Revised Chicken Meatball Mix",
  category: "Pantry",
  tags: ["GF", "Protein", "Batch Prep"],
  ingredients: `- 5 lb ground chicken
- 2 cups onion, finely diced and sweated
- 10 cloves garlic, sweated with onion
- 3/4 cup GF panko
- 4 eggs
- 1/4 cup olive oil
- 1/2 cup parsley, chopped
- 1 Tbsp dill, chopped (optional)
- Salt
- Black pepper`,

  instructions: `1. Sweat onions and garlic over low heat until softened. Cool completely.

2. Combine cooled onion mixture with ground chicken, GF panko, eggs, olive oil, parsley, dill, salt, and black pepper.

3. Mix gently until just combined.
- Do not overwork mixture.
- Texture should be loose but cohesive.

4. Portion into 6–7 oz meatballs.

5. Hard sear meatballs in cast iron pan to develop deep color.

6. Finish in 350°F oven until internal temperature reaches 160–165°F.
- Pull slightly early and allow to rest before service.`,

  notes: `Season aggressively.
Target 2.25–2.5% salt by total weight.

Chef Notes:
Proper sear is critical for flavor development.
Avoid overcooking — meatballs should remain juicy and tender.`

}
,{
  id: 1038,
  name: "Goma Tare",
  category: "Sauce",
  tags: ["GF", "Cold", "Sauce"],
  ingredients: `- 1 qt Kewpie mayo
- 2 cups sesame paste (tahini)
- 2 cups white miso
- 2 cups water
- 1/2 cup rice vinegar
- 1/2 cup mirin
- 2 cups sesame seeds`,

  instructions: `1. Combine Kewpie mayo, tahini, white miso, water, rice vinegar, and mirin in mixing bowl.
2. Whisk until completely smooth and fully incorporated.
3. Fold in sesame seeds.
4. Adjust consistency with additional water if needed.
5. Label and date before storing.`,

  notes: `Yield: approx. 2 quarts.

Rich sesame-forward sauce with balanced sweetness and acidity.
Excellent for tofu, noodle bowls, roasted vegetables, and composed salads.`

}
,{
  id: 1039,
  name: "Citrus Tahini Yogurt",
  category: "Sauce",
  tags: ["GF", "Cold", "Sauce", "Vegetarian"],
  ingredients: `- 3 qt Greek yogurt
- 1 qt tahini
- 1 1/2 cups lemon juice
- 1/2 cup orange juice
- Zest of 4 lemons
- Zest of 2 oranges
- 1/2 cup olive oil
- 1/4 cup honey
- 3 Tbsp kosher salt
- 2 Tbsp garlic, microplaned
- 1 Tbsp black pepper
- Cold water as needed`,

  instructions: `1. Combine Greek yogurt and tahini in large mixing bowl.
2. Add lemon juice, orange juice, citrus zests, olive oil, honey, garlic, salt, and black pepper.
3. Whisk thoroughly until smooth and fully incorporated.
4. Adjust consistency with cold water as needed.
5. Taste and adjust acidity and seasoning.
6. Label and date before storing.`,

  notes: `Yield: approx. 1 gallon.

Bright, creamy sauce with balanced citrus and nuttiness.
Excellent with roasted vegetables, grilled chicken, crispy tofu, grain bowls, and lamb applications.`

}
,{
  id: 1040,
  name: "Walnut Hummus",
  category: "Sauce",
  tags: ["Vegetarian", "Spread", "Cold"],
  ingredients: `- 1/4 cup olive oil
- 6 garlic cloves, rough chopped
- 2 cups walnuts, toasted
- Zest and juice of 1 lemon
- 1 tsp ground turmeric
- Pinch ground cumin
- 1 tsp white miso
- 1/2 cup Greek yogurt
- Salt and black pepper to taste`,

  instructions: `1. Combine olive oil and garlic in sauté pan.
2. Heat gently until garlic begins to bubble.
3. Lower heat and remove from heat before garlic browns.
- Remember carryover cooking.

4. In food processor combine garlic, garlic oil, toasted walnuts, and lemon zest.
5. Pulse until coarse and aromatic.

6. Add lemon juice, turmeric, cumin, and white miso.
7. Process until smooth paste forms.

8. Transfer mixture to bowl and fold in Greek yogurt.
9. Season with salt and black pepper to taste.
10. Label and date before storing.`,

  notes: `Rich walnut-forward spread with warm spice and balanced acidity.
Excellent for crostini, roasted vegetables, grain bowls, lamb, or composed mezze applications.`

}
,{
  id: 1041,
  name: "Miso-Honey Chili Aioli",
  category: "Sauce",
  tags: ["GF", "Cold", "Sauce"],
  ingredients: `- 2 cups Kewpie mayo
- 2 Tbsp white miso paste
- 1 1/2 Tbsp honey
- 2 tsp rice vinegar
- 1 tsp toasted sesame oil
- 1/2–1 tsp gochujang
- 1/2 tsp soy sauce
- Dash yuzu juice`,

  instructions: `1. Combine all ingredients in mixing bowl.
2. Whisk thoroughly until smooth and fully incorporated.
3. Taste and adjust heat, acidity, and sweetness as needed.
4. Label and date before storing.`,

  notes: `Yield: approx. 1 quart.

Balanced aioli with sweetness from honey, umami from white miso, and gentle chili heat from gochujang.
Excellent with crispy tofu, sandwiches, roasted vegetables, fries, and grain bowls.`

}
,{
  id: 1042,
  name: "Cauliflower Alfredo Sauce",
  category: "Sauce",
  tags: ["GF", "Vegetarian", "Sauce"],
  ingredients: `- 1/4 cup extra virgin olive oil, divided
- 4 garlic cloves, smashed
- 2 cups onion, chopped
- 8 cups cauliflower florets and stems
- 2 2/3 cups water
- 1 tsp kosher salt`,

  instructions: `1. Heat 3 Tbsp olive oil in large sauce pot over medium heat.
2. Add 1 smashed garlic clove and cook 1–2 minutes until softened but not browned.
3. Add onion and cook 5–6 minutes until soft and fragrant.
4. Add cauliflower, water, and kosher salt.
5. Bring to simmer, cover, and cook 12–15 minutes until cauliflower is completely tender and beginning to fall apart.
6. Remove from heat and cool slightly.
7. Transfer mixture to blender in batches if necessary and blend completely smooth.
8. Add remaining olive oil and blend briefly to finish.
9. Adjust consistency with hot water, stock, milk, or pasta water as needed.
10. Taste and adjust seasoning before service.`,

  notes: `Yield: approx. 4 cups.

Finish as needed with black pepper, lemon juice, parmesan, or chili flakes depending on application.

Excellent as lighter Alfredo alternative for pasta, roasted vegetables, grain bowls, or seafood applications.`

}
,{
  id: 1043,
  name: "Egg Salad",
  category: "Pantry",
  tags: ["Cold", "Sandwich", "Prep"],
  ingredients: `- 24 hard boiled eggs
- 2 Tbsp Dijon mustard
- 1 cup mayo
- 1 Tbsp chives, small cut
- 1 1/2 tsp White Magic seasoning`,

  instructions: `1. Chop hard boiled eggs to desired consistency.
2. Combine eggs, Dijon mustard, mayo, chives, and White Magic seasoning in mixing bowl.
3. Fold ingredients together gently until evenly combined.
4. Have chef taste for seasoning and consistency.
5. Portion with #10 blue scoop onto 2 slices Wonder bread for service.`,

  notes: `Yield: approx. 10 sandwiches using #10 (2 oz) blue scoop.

Keep properly chilled during service.`

}
,{
  id: 1044,
  name: "Pimento Cheese",
  category: "Pantry",
  tags: ["Cold", "Spread", "Vegetarian"],
  ingredients: `- 1 lb shredded cheddar
- 4 oz cream cheese, room temperature
- 1/2 cup mayo
- 1/2 tsp cayenne pepper
- 1 cup roasted red peppers, diced
- Salt and black pepper to taste`,

  instructions: `1. Combine shredded cheddar, cream cheese, mayo, cayenne pepper, and roasted red peppers in mixing bowl.
2. Fold ingredients together until evenly combined.
3. Season with salt and black pepper to taste.
4. Have chef taste for quality and consistency.
5. Label and date before storing.`,

  notes: `Yield: approx. 2 quarts / 64 oz.

Food Cost: $7.96 total batch.
Approx. $0.12 per ounce.

Excellent for sandwiches, crackers, burgers, or vegetable platters.`

}
,{
  id: 1045,
  name: "Potato Pavé",
  category: "Banquet",
  tags: ["Potato", "Side", "Batch Prep", "Vegetarian"],
  ingredients: `- 10 lb russet potatoes
- 2 1/2 lb unsalted butter, melted
- 2 1/2 Tbsp kosher salt
- 1 1/2 tsp white pepper`,

  instructions: `1. Prep the pan:
- Line 2" hotel pan with parchment, allowing overhang on long sides.
- Lightly brush parchment with butter.

2. Slice potatoes:
- Using mandoline, slice potatoes to 1/16" thickness.
- Keep slices stacked neatly.
- Do not rinse potatoes.

3. Season potatoes:
- Toss gently with melted butter, reserving about 1/2 cup.
- Add kosher salt and white pepper.

4. Build layers:
- Lay potato slices tightly, overlapping slightly.
- Press gently every few layers.
- Keep layers straight for clean slicing.

5. Finish:
- Brush remaining butter over top.

6. Bake:
- Cover tightly with parchment and foil.
- Bake at 325°F for 90–105 minutes.

7. Test doneness:
- Knife should slide through with zero resistance.
- Do not brown at this stage.

8. Press:
- While hot, place parchment and another pan directly on top.
- Add 10–15 lb weight.
- Cool 30 minutes at room temperature.
- Refrigerate overnight minimum 8 hours.

9. Portion and crisp:
- Cut into desired portions.
- Place on parchment-lined tray.
- Brush lightly with butter.
- Roast at 425°F convection for 15–20 minutes, flipping once.`,

  notes: `Yield: approx. 28 portions (24 service + buffer).

Finished portion:
Approx. 2" x 1.5" x 1.5"

Food Cost: $9.76 batch
Approx. $0.35 per serving.

Chef Notes:
Do not rinse potatoes — starch is critical for lamination.
Proper pressing overnight is essential for clean cuts and structure.`

}
,{
  id: 1046,
  name: "Chocolate Mousse",
  category: "Dessert",
  tags: ["Dessert", "Chocolate", "Banquet"],
  ingredients: `- 3 cups heavy cream
- 6 egg yolks
- 1/3 cup honey
- 1 Tbsp Grand Marnier
- 10 oz milk chocolate
- 4 oz dark chocolate`,

  instructions: `1. Whip heavy cream to soft peaks and reserve chilled.

2. Whip egg yolks to ribbon stage.

3. Heat honey until just boiling.
- Slowly whip hot honey into egg yolks.
- Continue whipping until mixture is fluffy and no longer warm.
- Stir in Grand Marnier.

4. Melt milk chocolate and dark chocolate together over double boiler until smooth.

5. Quickly fold warm chocolate mixture into egg yolk mixture.

6. Fold whipped cream gently into chocolate base until fully incorporated.

7. Portion and chill before service.`,

  notes: `Yield: approx. 8 cups.

Mother's Day Scaled Batch:
- 7 1/2 cups heavy cream
- 15 egg yolks
- ~2/3 cup honey (5 1/3 oz)
- 2 1/2 Tbsp Grand Marnier
- 25 oz milk chocolate
- 10 oz dark chocolate

Chef Notes:
Work quickly when folding warm chocolate into yolks to prevent seizing.
Do not overwhip cream — soft peaks only for proper mousse texture.`

}
,{
  id: 1047,
  name: "White Chocolate Cranberry Cookies",
  category: "Dessert",
  tags: ["Dessert", "Cookie", "Batch Prep"],
  ingredients: `- 3 cups butter, softened
- 3 cups white sugar
- 3 cups brown sugar
- 6 eggs
- 3 Tbsp vanilla extract
- 10 1/2 cups all-purpose flour
- 3 tsp baking soda
- 3 tsp salt
- 3 cups white chocolate chips
- 3 cups dried cranberries`,

  instructions: `1. Cream butter, white sugar, and brown sugar until light and fluffy.

2. Add eggs and vanilla extract.
- Mix until fully combined.

3. In separate bowl whisk together flour, baking soda, and salt.

4. Add dry ingredients to wet ingredients.
- Mix until just combined.

5. Fold in white chocolate chips and dried cranberries.

6. Scoop into 1.5 oz portions using #40 scoop.
- Chill 20–30 minutes for best shape and spread control.

7. Bake at 350°F for 10–12 minutes until lightly golden around edges.

8. Cool before storage or service.`,

  notes: `Yield: approx. 90 cookies at 1.5 oz each.

Total dough yield:
Approx. 135 oz / 8.4 lb dough.

Chef Notes:
Do not overmix once flour is added.
Chilling dough improves shape, texture, and even baking.`

}
,{
  id: 1048,
  name: "Coconut Nest Cookies",
  category: "Dessert",
  tags: ["Dessert", "Cookie", "Easter"],
  ingredients: `- 90 candy coated chocolate eggs
- 2/3 cup all-purpose flour
- 5 1/2 cups sweetened coconut flakes
- 14 oz sweetened condensed milk
- 1 tsp vanilla extract
- Pinch salt`,

  instructions: `1. Preheat oven to 350°F.

2. In mixing bowl combine flour, coconut flakes, and salt.

3. Add sweetened condensed milk and vanilla extract.
- Mix thoroughly until fully combined.

4. Divide mixture into 30 portions.

5. With wet hands shape each portion into approximately 2" circle.
- Press thumb into center to create nest shape.

6. Place on parchment-lined sheet tray.

7. Bake 10–12 minutes until lightly browned.

8. Cool briefly on tray.
- While still soft, reshape indent if needed.

9. Cool completely.

10. Place 3 candy coated chocolate eggs into each cookie before service.`,

  notes: `Yield: approx. 30 cookies.

Chef Notes:
Wet hands make shaping easier and prevent sticking.
Reshaping while warm gives cleaner nest appearance.`

}
,{
  id: 1049,
  name: "Gingerbread Cookies",
  category: "Dessert",
  tags: ["Dessert", "Cookie", "Holiday"],
  ingredients: `- 6 lb flour
- 2 Tbsp baking soda
- 1 Tbsp salt
- 6 Tbsp ground ginger
- 4 Tbsp cinnamon
- 1 Tbsp cloves
- 2 1/4 lb butter, softened
- 4 cups brown sugar
- 3 cups molasses
- 6 eggs`,

  instructions: `1. Cream butter and brown sugar until light and fluffy.

2. Add molasses and eggs.
- Mix until fully incorporated.

3. In separate bowl whisk together flour, baking soda, salt, ginger, cinnamon, and cloves.

4. Add dry ingredients to wet ingredients.
- Mix until dough forms.

5. Chill dough thoroughly before rolling.

6. Roll dough to 1/4" thickness.

7. Cut with gingerbread cutter shapes.

8. Bake at 350°F for 10–12 minutes until edges are firm.

9. Cool completely before decorating or storing.`,

  notes: `Yield: approx. 48 large cookies.

Can be baked 2–3 days ahead.
Store airtight after cooling.

Chef Notes:
Do not overbake — centers should remain slightly soft for best texture.`

}
,{
  id: 1050,
  name: "Brown Butter Mini M&M Cookies",
  category: "Dessert",
  tags: ["Dessert", "Cookie", "Batch Prep"],
  ingredients: `- 3 cups butter
- 3 cups brown sugar
- 1 1/2 cups white sugar
- 6 eggs
- 2 Tbsp vanilla extract
- 8 1/4 cups flour
- 3 tsp baking soda
- 3 tsp salt
- 4 1/2 cups mini M&Ms`,

  instructions: `1. Brown the butter:
- Melt butter over medium heat.
- Continue cooking until milk solids are golden brown and butter smells nutty.
- Chill until cooled and semi-solid before using.

2. Cream:
- Mix browned butter with brown sugar and white sugar.
- Add eggs one at a time.
- Add vanilla extract.

3. Dry mix:
- Whisk together flour, baking soda, and salt.

4. Add dry ingredients to wet ingredients.
- Mix until just combined.

5. Fold in mini M&Ms.

6. Chill dough 30–45 minutes for thicker cookies.

7. Portion dough:
- 2 oz for large cookies
- 1.5 oz for buffet size

8. Bake at 350°F for 10–12 minutes.
- Pull with slightly underdone centers.

9. Cool before storage or service.`,

  notes: `Yield:
- Approx. 84 cookies at 2 oz
- Approx. 120 cookies at 1.5 oz

Chef Notes:
Cooling browned butter before mixing is critical for proper cookie structure.
Do not overbake — centers should remain slightly soft.`

}
,{
  id: 1051,
  name: "Spinach & Artichoke Dip",
  category: "Pantry",
  tags: ["Appetizer", "Vegetarian", "Hot Dip"],

  ingredients: `- 2 lb spinach, fresh or frozen, cooked and squeezed dry (raw equivalent)
- 1 1/2 qt artichoke hearts, drained and chopped (approx. 3 lb)
- 3 lb cream cheese, softened
- 1 qt sour cream
- 2 cups Kewpie mayo
- 1/4 cup garlic purée
- 1 cup shallots, finely diced
- 1 1/2 lb mozzarella, shredded
- 1 lb Parmesan, grated
- 1 cup white wine
- 1/4 cup lemon juice
- 1 Tbsp crushed red pepper
- Salt and black pepper to taste`,

  instructions: `1. Prepare spinach:
- Cook spinach until wilted.
- Drain thoroughly and squeeze out as much moisture as possible.
- Rough chop and reserve.

2. Build aromatic base:
- Sweat shallots and garlic purée in a small amount of oil over medium-low heat until softened without browning.
- Deglaze with white wine and reduce by half.

3. Build cheese base:
- Reduce heat to low.
- Add softened cream cheese, sour cream, and Kewpie mayo.
- Stir until smooth and fully incorporated.
- Avoid scorching or boiling.

4. Incorporate vegetables:
- Fold in drained spinach and chopped artichoke hearts.
- Mix thoroughly.

5. Add cheeses:
- Fold in mozzarella and Parmesan.
- Stir gently until melted and evenly incorporated.

6. Finish seasoning:
- Add lemon juice and crushed red pepper.
- Season with salt and black pepper.
- Have chef taste for quality.

7. Service:
- Transfer to appropriate baking or service pans.
- Reheat to 165°F for hot service.
- Hold at 135°F or above.
- Cool rapidly and refrigerate promptly if preparing ahead.`,

  notes: `Yield: Half batch. Measure finished volume.

Chef Notes:
Spinach must be thoroughly squeezed dry to prevent a watery dip.

Keep heat gentle while incorporating dairy to prevent separation.

For banquet service, prepare ahead, chill rapidly, and reheat in shallow pans.

Allergens: Dairy and egg. Verify individual product labels.`
}
,{
  id: 1052,
  name: "Apple Cider-Dijon Vinaigrette",
  category: "Sauce",
  tags: ["Vinaigrette", "Dressing", "Vegetarian", "Gluten Free"],

  ingredients: `- 3 cups + 2 Tbsp apple cider vinegar
- 8 cups neutral oil (canola or grapeseed)
- 3/4 cup + 2 tsp Dijon mustard
- 6 Tbsp + 1 tsp honey
- 3/4 cup + 2 tsp shallots, finely minced
- 2 Tbsp + 1 tsp kosher salt, or to taste
- 1 Tbsp + 1/2 tsp freshly cracked black pepper
- 1 Tbsp + 1/2 tsp fresh thyme, finely chopped`,

  instructions: `1. Build vinaigrette base:
- Combine apple cider vinegar, Dijon mustard, honey, shallots, salt, black pepper, and fresh thyme in a blender.

2. Blend:
- Blend until shallots are finely incorporated and mixture is smooth.

3. Emulsify:
- With blender running on low speed, slowly drizzle in neutral oil.
- Continue blending until a stable emulsion forms.
- Work in batches if necessary.

4. Adjust seasoning:
- Taste and adjust salt and pepper.
- Vinaigrette should be noticeably acidic with a subtle sweetness.

5. Finish:
- Check finished volume and adjust to 1 gallon while maintaining flavor balance.
- Transfer to labeled containers.

6. Storage:
- Refrigerate until service.
- Shake or whisk before each use if separation occurs.`,

  notes: `Yield: Approximately 1 gallon (128 fl oz).

Chef Notes:
Maintain a slow, steady stream of oil during blending to develop a stable emulsion.

The finished vinaigrette should be bright and acidic, with Dijon providing body and honey balancing the sharpness.

Verify Dijon mustard is gluten-free before serving to guests with celiac disease.

Keep refrigerated at 41°F or below.`
},{
  id: 1053,
  name: "Pistachio Pistou",
  category: "Sauce",
  tags: ["Sauce", "Pistachio", "Vegan", "Gluten Free"],

  ingredients: `- 1 1/2 cups pistachios
- 2 Tbsp sunflower oil
- 6 Tbsp sherry vinegar
- 6 Tbsp apple cider vinegar
- 4 Tbsp shallots, finely chopped
- 2 tsp garlic, minced
- 2 tsp agave syrup
- 1 Tbsp kosher salt
- 1/4 tsp freshly ground black pepper
- 1 1/2 cups olive oil`,

  instructions: `1. Toast pistachios:
- Combine pistachios and sunflower oil in a small skillet over medium heat.
- Toast, stirring frequently, until nuts are fragrant and golden brown, approximately 3 minutes.
- Remove from heat.

2. Build pistou base:
- Transfer toasted pistachios to a food processor.
- Add sherry vinegar, apple cider vinegar, shallots, garlic, agave syrup, kosher salt, and black pepper.

3. Process:
- Pulse for 5–8 seconds to begin breaking down pistachios.

4. Emulsify:
- With food processor running, slowly drizzle olive oil through feed tube.
- Continue processing until mixture resembles a coarse pesto.

5. Finish:
- Taste and adjust seasoning.
- Pistou should have a slightly coarse texture with visible pieces of pistachio.

6. Storage:
- Transfer to a clean, labeled container.
- Refrigerate at 41°F or below.
- Stir before service.`,

  notes: `Yield: Approximately 1 quart, depending on final texture.

Chef Notes:
Do not overprocess. Maintain a slightly coarse texture rather than a completely smooth purée.

Toast pistachios gently to develop their natural oils and nutty flavor without burning.

Allergens: Contains tree nuts (pistachios).

Verify individual ingredient labels for gluten-free compliance.`
}
,{
  id: 1055,
  name: "Comeback Sauce",
  category: "Sauce",
  tags: ["Sauce", "Condiment", "Dipping Sauce"],

  ingredients: `- 1/4 cup honey
- 2 Tbsp yellow mustard
- 1/4 cup BBQ sauce
- 2 Tbsp lemon juice
- 1/2 cup mayonnaise
- 1 Tbsp old-fashioned whole grain mustard`,

  instructions: `1. Combine ingredients:
- Place honey, yellow mustard, BBQ sauce, lemon juice, mayonnaise, and whole grain mustard in a mixing bowl.

2. Mix:
- Whisk thoroughly until smooth and all ingredients are fully incorporated.

3. Finish:
- Taste and adjust seasoning as needed.

4. Storage:
- Transfer to a clean, labeled container.
- Refrigerate at 41°F or below.
- Stir before service.`,

  notes: `Yield: Approximately 1 1/4 cups.

Chef Notes:
Whisk thoroughly to evenly distribute the whole grain mustard.

Excellent as a dipping sauce for fried foods, sandwiches, and chicken.

Allergens: Contains egg from mayonnaise. Verify BBQ sauce and mustard labels for additional allergens.`
},
{
  id: 1056,
  name: "Chef's Smash Burger Sauce",
  category: "Sauce",
  tags: ["Sauce", "Condiment", "Burger", "Sandwich"],

  ingredients: `- 2 cups mayonnaise
- 1/2 cup sweet pickle relish
- 1/4 cup yellow mustard
- 2 Tbsp ketchup
- 2 tsp smoked paprika
- 1 tsp garlic powder
- 1 tsp onion powder
- 1/2 tsp kosher salt`,

  instructions: `1. Combine ingredients:
- Place mayonnaise, sweet pickle relish, yellow mustard, and ketchup in a mixing bowl.

2. Add seasonings:
- Add smoked paprika, garlic powder, onion powder, and kosher salt.

3. Mix:
- Whisk thoroughly until all ingredients are evenly incorporated.

4. Finish:
- Taste and adjust seasoning as needed.

5. Storage:
- Transfer to a clean, labeled container.
- Refrigerate at 41°F or below.
- Stir before service.`,

  notes: `Yield: Approximately 3 cups.

Chef Notes:
Allow sauce to rest under refrigeration for at least 30 minutes before service to develop flavor.

Maintain visible pieces of sweet pickle relish for texture.

Ideal for smash burgers, sandwiches, and dipping sauce.

Allergens: Contains egg from mayonnaise. Verify individual product labels for additional allergens.`
}
,{
  id: 1057,
  name: "Honeycrisp Apple Brown Butter Cake",
  category: "Dessert",
  tags: ["Dessert", "Cake", "Apple", "Fall", "Cast Iron"],

  ingredients: `HONEYCRISP APPLE TOPPING
- 3 medium Honeycrisp apples (approx. 1 1/2 lb)
- 3 oz unsalted butter
- 3 oz light brown sugar
- 1 Tbsp lemon juice
- 1/2 tsp ground cinnamon
- 1/4 tsp kosher salt
- 1 tsp vanilla extract

BROWN BUTTER CAKE BATTER
- 8 oz unsalted butter
- 7 oz granulated sugar
- 3 oz light brown sugar
- 3 large eggs
- 10 oz all-purpose flour
- 2 tsp baking powder
- 1/4 tsp baking soda
- 1/2 tsp kosher salt
- 6 fl oz whole milk
- 4 oz sour cream
- 2 tsp vanilla extract`,

  instructions: `1. PREPARE HONEYCRISP APPLE TOPPING:
- Peel and core Honeycrisp apples.
- Slice into approximately 1/4-inch wedges.
- Melt 3 oz butter in a large sauté pan over medium-high heat.
- Add apples and sauté for 2–3 minutes.
- Add brown sugar, cinnamon, and salt.
- Continue cooking another 2–3 minutes until apples begin to caramelize.
- Add lemon juice and vanilla extract.
- Remove from heat.
- Apples should remain slightly firm, as they will finish cooking in the cakes.
- Reserve caramelized liquid from the pan.

2. BROWN THE BUTTER:
- Place 8 oz butter in a saucepan over medium heat.
- Cook until milk solids turn golden brown and develop a nutty aroma.
- Remove from heat.
- Transfer to a bowl and cool until warm but no longer hot.
- Retain all browned milk solids for the cake batter.

3. PREPARE DRY INGREDIENTS:
- Whisk together flour, baking powder, baking soda, and kosher salt.
- Set aside.

4. PREPARE WET INGREDIENTS:
- Whisk together whole milk, sour cream, and vanilla extract until smooth.

5. MIX CAKE BATTER:
- Combine cooled brown butter, granulated sugar, and brown sugar in a mixing bowl.
- Beat until thoroughly combined.
- Add eggs one at a time, mixing between additions.
- Add dry ingredients in three additions, alternating with the milk mixture.
- Mix just until incorporated.
- Do not overmix.
- Finished batter should be thick but spreadable.

6. PREPARE CAST IRON SKILLETS:
- Lightly butter six 6.5-inch cast iron skillets.
- Divide cake batter evenly between skillets.
- Spread batter evenly.

7. ASSEMBLE CAKES:
- Arrange caramelized Honeycrisp apple slices in a circular, overlapping pattern across each cake.
- Lightly press apples into batter.
- Spoon a small amount of reserved apple caramel over the apples.
- Do not overload cakes with apples.

8. BAKE:
- Preheat convection oven to 350°F, low fan.
- Bake approximately 25–30 minutes.
- Begin checking at 22 minutes.
- Cakes are finished when tops are golden brown and a cake tester inserted into the center comes out clean.
- Target internal temperature: approximately 200–205°F.
- Remove promptly when finished to prevent overbaking from residual cast iron heat.

9. COOL AND REMOVE:
- Allow cakes to cool in skillets for 10 minutes.
- Run a thin offset spatula around edges.
- Carefully remove cakes, keeping apple topping facing upward.
- Transfer to parchment-lined sheet trays.
- Cool completely.

10. STORAGE:
- Cover and refrigerate after cooling.
- For service, gently rewarm as needed.`,

  notes: `Yield: 6 individual cakes in 6.5-inch cast iron skillets.

Chef Notes:
Keep all toasted milk solids when browning butter for maximum flavor.

Apples should be slightly firm after caramelizing. They will finish cooking during baking.

Do not overmix batter once flour is added.

Distribute batter evenly between six skillets. Verify portion weight against actual finished batter yield.

Cast iron retains heat. Remove cakes promptly once baked.

Shelf Life:
Best served within 2–3 days when properly refrigerated.

Production:
For quantities exceeding six cakes, clean and reuse cast iron skillets for subsequent batches.

Allergens:
Contains wheat, dairy, and eggs.`
}
,{
  id: 1058,
  name: "Maple Bourbon Caramel",
  category: "Sauce",
  tags: ["Dessert", "Caramel", "Maple", "Bourbon"],

  ingredients: `- 6 oz granulated sugar
- 2 fl oz water
- 8 fl oz heavy cream
- 4 fl oz pure maple syrup
- 2 oz unsalted butter
- 1 1/2 fl oz bourbon
- 1/4 tsp kosher salt
- 1/2 tsp vanilla extract`,

  instructions: `1. PREPARE CARAMEL BASE:
- Combine granulated sugar and water in a heavy-bottomed saucepan.
- Cook over medium-high heat until sugar reaches a deep amber color.
- Avoid stirring once sugar begins boiling.

2. ADD CREAM:
- Warm heavy cream separately.
- Carefully whisk warm cream into caramel in small additions.
- Mixture will bubble vigorously.
- Continue whisking until smooth.

3. ADD MAPLE SYRUP:
- Add pure maple syrup.
- Return mixture to a gentle simmer.

4. ADD BOURBON:
- Stir in bourbon.
- Simmer gently for 2–3 minutes.

5. FINISH CARAMEL:
- Remove saucepan from heat.
- Whisk in unsalted butter, kosher salt, and vanilla extract.
- Continue whisking until butter is fully incorporated.

6. BLEND:
- Using an immersion blender, blend briefly until caramel is smooth and emulsified.
- Keep blender head fully submerged to avoid incorporating excess air.

7. SERVICE:
- Hold warm for immediate service.
- Stir before serving.

8. STORAGE:
- Transfer to a clean, labeled container.
- Cool rapidly and refrigerate at 41°F or below.
- Reheat gently over low heat, stirring frequently.`,

  notes: `Yield: Approximately 2 cups.

Chef Notes:
Cook sugar to a deep amber for a rich caramel flavor without bitterness.

Warm heavy cream before adding to prevent excessive seizing.

Add cream slowly, as hot caramel will bubble vigorously.

Do not over-reduce after adding maple syrup and bourbon.

Simmering bourbon for 2–3 minutes does not eliminate all alcohol.

Excellent accompaniment for Honeycrisp Apple Brown Butter Cake.

Allergens: Contains dairy.`
}
,{
  id: 1059,
  name: "Chicken Parmesan Breading",
  category: "Pantry",
  tags: ["Breading", "Chicken", "Gluten Free", "Italian"],

  ingredients: `- 8 oz gluten-free panko breadcrumbs (1 box)
- 2 oz grated Parmesan cheese
- 1 Tbsp dried oregano`,

  instructions: `1. Add the entire 8 oz box of gluten-free panko breadcrumbs to the Robot Coupe.

2. Add 2 oz grated Parmesan cheese.

3. Add 1 Tbsp dried oregano.

4. Pulse until breadcrumbs, Parmesan, and oregano are evenly incorporated and reduced to a fine, uniform crumb.

5. Do not overprocess into a powder.

6. Transfer breading to a clean, labeled container.

7. Keep dry and covered until ready for breading chicken.`,

  notes: `Yield: Approximately 10 oz breading.

Ratio:
8 parts gluten-free panko
2 parts grated Parmesan
1 Tbsp dried oregano

Chef Notes:
Use dried oregano, not fresh.

Do not add salt. Parmesan provides seasoning.

Do not overprocess in the Robot Coupe.

For gluten-free service, verify all ingredient labels and use dedicated gluten-free breading equipment.

Allergens: Contains dairy.`
}
,{
  id: 1060,
  name: "Walleye Milanese Breading",
  category: "Pantry",
  tags: ["Breading", "Seafood", "Gluten Free", "Italian"],

  ingredients: `- 8 oz gluten-free panko breadcrumbs (1 box)
- 1 1/2 oz grated Parmesan cheese
- 2 Tbsp dried parsley
- 1 tsp finely grated lemon zest
- 1/2 tsp freshly ground black pepper`,

  instructions: `1. Place the entire 8 oz box of gluten-free panko breadcrumbs into the Robot Coupe.

2. Add grated Parmesan cheese, dried parsley, lemon zest, and black pepper.

3. Process until all ingredients are thoroughly blended and the breadcrumbs have a consistent texture.

4. Transfer breading to a clean, labeled container.

5. Keep refrigerated and covered until service.

6. For breading walleye:
- Dredge fish in seasoned gluten-free flour.
- Dip into beaten eggs.
- Coat evenly with Milanese breading.
- Gently press breading onto fish to ensure proper adhesion.

7. Cook until golden brown and fish reaches the required internal temperature.`,

  notes: `Yield: Approximately 10 oz breading.

Chef Notes:
Use dried parsley rather than fresh to maintain consistency in the breading.

Lemon zest adds brightness without making the breading overly acidic.

Do not add salt to the breading. Season the fish and flour separately.

Use dedicated gluten-free equipment and utensils to prevent cross-contact.

Because fresh lemon zest introduces moisture, prepare in small batches and keep refrigerated.

Allergens: Contains dairy, fish and egg when used in the complete breading procedure.`
}
,{
  id: 1061,
  name: "Beef Bolognese",
  category: "Sauce",
  tags: ["Pasta", "Italian", "Beef", "Batch Prep"],

  ingredients: `- 10 lb ground beef
- 2 Tbsp fennel seeds
- 1/2 cup garlic, minced
- 1 1/2 cups shallots, finely diced
- 1 #6 can diced tomatoes
- 1 #6 can crushed tomatoes
- 2 cans (28 oz each) Pomodoro sauce
- 4 bay leaves
- 1 bottle red wine
- Kosher salt, to taste
- Freshly ground black pepper, to taste`,

  instructions: `1. BROWN THE GROUND BEEF:
- Heat a large heavy-bottomed pot or tilt skillet over medium-high heat.
- Add ground beef and cook until thoroughly browned.
- Break beef apart while cooking to maintain a consistent texture.
- Cook in batches if necessary to avoid overcrowding.
- Ground beef must reach an internal temperature of 160°F.

2. DRAIN THE BEEF:
- Transfer cooked ground beef into a perforated hotel pan set over a solid hotel pan.
- Allow excess fat to drain completely.
- Discard drained grease.
- Reserve cooked beef.

3. TOAST FENNEL SEEDS:
- Return cooking pot to medium heat.
- Add fennel seeds directly to the pot.
- Toast for approximately 30–60 seconds, stirring frequently, until fragrant.
- Do not burn the fennel seeds.

4. ADD AROMATICS:
- Add diced shallots and cook until softened, approximately 3–4 minutes.
- Add minced garlic and cook an additional 1–2 minutes.
- Stir frequently to prevent garlic from burning.
- Deglaze with one bottle red wine reduce by 75 percent

5. BUILD TOMATO SAUCE:
- Add 1 #6 can diced tomatoes.
- Add 1 #6 can crushed tomatoes.
- Add both 28 oz cans of Pomodoro sauce.
- Stir thoroughly to combine.

6. ADD BEEF AND BAY LEAVES:
- Return drained ground beef to the tomato sauce.
- Add 4 bay leaves.
- Stir until beef is evenly distributed throughout the sauce.

7. SIMMER:
- Bring sauce to a gentle simmer.
- Reduce heat to low.
- Simmer uncovered for approximately 1 1/2–2 hours.
- Stir frequently, scraping the bottom of the pot to prevent scorching.
- Maintain a gentle simmer, not a rolling boil.

8. FINISH:
- Taste and season with kosher salt and black pepper.
- Adjust consistency as needed.
- Remove all bay leaves before service.

9. STORAGE:
- Transfer to shallow hotel pans for rapid cooling.
- Cool from 135°F to 70°F within 2 hours and from 70°F to 41°F within an additional 4 hours.
- Cover, label, date, and refrigerate at 41°F or below.
- Reheat to 165°F for hot holding.`,

  notes: `Yield: Large batch. Record actual finished yield.

Chef Notes:
Brown ground beef thoroughly before draining.

Always drain cooked beef in a perforated hotel pan to remove excess grease.

Toast fennel seeds before adding aromatics to develop their flavor.

Do not burn garlic or fennel seeds.

Maintain a gentle simmer to develop flavor and reduce the sauce.

Stir frequently to prevent scorching.

Remove all bay leaves before service.

Allergens:
Verify Pomodoro sauce ingredients for allergens and gluten-free compliance.`
}
,{
  id: 1062,
  name: "Cherry Pepper Relish",
  category: "Sauce",
  tags: ["Relish", "Condiment", "Spicy", "Vegan", "GF"],

  ingredients: `- 1 (16 oz / 454 g) jar sweet cherry peppers, drained, stems removed
- 3 Tbsp Calabrian chile paste
- 1/4 cup distilled white vinegar
- 1/4 cup sunflower oil
- 1 1/2 Tbsp agave syrup
- 1 tsp cayenne pepper
- 1/2 tsp kosher salt`,

  instructions: `1. PREPARE PEPPERS:
- Drain sweet cherry peppers thoroughly.
- Remove stems.

2. COMBINE INGREDIENTS:
- Place cherry peppers, Calabrian chile paste, distilled white vinegar, sunflower oil, agave syrup, cayenne pepper, and kosher salt into a blender.

3. BLEND:
- Blend on low speed until mostly smooth.
- Maintain small pieces of pepper for texture.
- Do not completely purée.

4. FINISH:
- Transfer relish to a clean, airtight container.
- Label, date, and refrigerate.

5. SERVICE:
- Stir before using.
- Keep refrigerated at 41°F or below.`,

  notes: `Yield: Approximately 2 cups.

Chef Notes:
The finished relish should be mostly smooth with small pieces of pepper remaining.

Sweet cherry peppers provide the base flavor, while Calabrian chile paste and cayenne contribute heat.

Excellent for sandwiches, burgers, and grilled meats.

Storage:
Keep refrigerated. The cookbook specifies up to 1 month; 
Allergens:
Verify Calabrian chile paste and other packaged ingredients for gluten-free compliance.`
}
,{
  id: 1063,
  name: "Dark Chocolate Crème Brûlée",
  category: "Dessert",
  tags: ["GF", "EGG"],
  ingredients: `Yield: Approximately 15–16 portions
Portion Size: 5 fl oz

48 fl oz heavy cream
8 fl oz whole milk
12 oz dark chocolate (55–65% cacao)
12 large egg yolks
7 oz granulated sugar
2 tsp vanilla extract
1/4 tsp kosher salt
Granulated sugar for brûlée, as needed`,
  instructions: `1. Combine heavy cream and whole milk in a saucepan. Heat to 170–180°F.

2. Place chocolate in a mixing bowl. Pour one-third of the hot cream mixture over the chocolate. Allow to sit for 1 minute and whisk until smooth.

3. Incorporate remaining cream mixture.

4. In a separate bowl, whisk together egg yolks, sugar and salt. Avoid incorporating excessive air.

5. Slowly temper the egg yolks with the warm chocolate mixture. Add vanilla extract.

6. Strain through a fine chinois and skim any foam from the surface.

7. Portion 5 fl oz into shallow 6 oz ramekins.

8. Arrange ramekins in hotel pans. Add hot water halfway up the sides of the ramekins. Cover loosely with foil.

9. Bake until edges are set and centers retain a slight jiggle. Target an internal temperature of 175–180°F.

CONVENTIONAL OVEN:
300°F for approximately 30–40 minutes.

COMBI OVEN:
275°F, 30% humidity, low fan.
Approximately 30–40 minutes.

10. Remove ramekins from water bath. Cool and refrigerate for a minimum of 4 hours, preferably overnight.

11. Before service, sprinkle an even layer of granulated sugar over the custard and caramelize with a torch.

CHEF'S NOTES:
- Preferred chocolate: Valrhona Équatoriale 55%.
- Do not overcook. Chocolate will provide additional structure as the custard cools.
- Store covered and refrigerated at 41°F or below.
- Shelf life: 3 days.
- Brûlée to order.
- Contains dairy and eggs.
- Verify chocolate is gluten-free before labeling GF.`
},
{
  id: 1064,
  name: "Reese's Chunk Cookies",
  category: "Dessert",
  tags: ["Dessert", "Cookies", "Baking", "NUTS", "EGG", "Dairy", "Contains Gluten"],

  ingredients: `WET INGREDIENTS:
- 20 oz unsalted butter, softened (1 lb 4 oz)
- 1 7/8 cups granulated sugar (13.5 oz)
- 1 7/8 cups brown sugar (14 oz)
- 5 whole eggs
- 5 tsp vanilla extract
- 2 1/2 cups creamy peanut butter (24-26 oz)

DRY INGREDIENTS:
- 6 1/4 cups all-purpose flour (31-32 oz)
- 2 1/2 tsp baking soda
- 2 1/2 tsp baking powder
- 1 1/4 tsp salt

MIX-INS:
- 3 3/4 cups Reese's chunks (1 lb 6 oz to 1 lb 8 oz)
- Additional Reese's pieces for garnish`,

  instructions: `1. CREAM BUTTER AND SUGAR:
- Place softened butter, granulated sugar, and brown sugar into a mixer fitted with the paddle attachment.
- Cream until light and fluffy.

2. ADD WET INGREDIENTS:
- Add creamy peanut butter and mix until smooth.
- Add eggs one at a time, mixing between additions.
- Add vanilla extract.
- Scrape down the sides and bottom of the mixing bowl.

3. PREPARE DRY INGREDIENTS:
- In a separate bowl, whisk together flour, baking soda, baking powder, and salt.

4. MIX COOKIE DOUGH:
- Add dry ingredients to wet ingredients in two additions.
- Mix just until incorporated.
- Fold in Reese's chunks until evenly distributed.
- Do not overmix.

5. PORTION:
- Portion cookie dough into 1.5 oz portions by weight.
- Arrange on parchment-lined sheet trays.
- Press 3-4 additional Reese's pieces into the top of each cookie for presentation.
- Refrigerate portions for 20-30 minutes before baking.

6. BAKE:
- Preheat oven to 350°F.
- Bake for approximately 8-10 minutes.
- Cookies are finished when the edges are set and the centers remain slightly soft.
- Do not overbake.

7. COOL:
- Allow cookies to rest briefly on the sheet tray before transferring to a cooling rack.
- Cool completely before packaging or storing.`,

  notes: `Yield: Approximately 90-95 cookies at 1.5 oz each, depending on actual ingredient weights and production loss.

Portion Size: 1.5 oz by weight.

CHEF NOTES:
- Reese's Pieces, chopped miniature peanut butter cups, or Reese's baking chunks may be used.
- Press additional Reese's pieces into the tops before baking for better presentation.
- If dough is too soft, place portioned cookies in the freezer for 10 minutes before baking.
- For a thicker cookie, increase all-purpose flour by 1/2 cup.
- Avoid overmixing after adding the flour.
- Cookies should have set edges and a soft, tender center.
- Weigh portions rather than relying on scoop size to maintain consistency.

ALLERGENS:
- Peanuts
- Wheat / Gluten
- Dairy
- Eggs
- Verify Reese's product labels for soy and additional allergens.`
}
,{
  id: 1066,
  name: "Corn Ricotta Filling",
  category: "Pantry",
  tags: ["GF", "EGG", "Dairy", "Filling"],

  ingredients: `- 3 cups fresh sweet corn (approximately 5–6 ears, shaved)
- 2 cups whole milk ricotta, drained if loose
- 1/2 cup heavy cream
- 3 whole eggs
- 3/4 cup grated Parmesan
- 1 small shallot, finely diced
- 1 clove garlic, puréed
- 1 Tbsp olive oil
- 1 Tbsp butter
- 1 tsp lemon zest
- 1 Tbsp chives, thinly sliced
- Kosher salt, to taste
- Ground white pepper, to taste`,

  instructions: `1. Heat butter and olive oil in a sauté pan over medium-low heat.

2. Sweat shallot and garlic until softened and fragrant without developing color.

3. Add fresh corn and cook for 2–3 minutes, just enough to remove the raw edge while maintaining texture.

4. Remove from heat and allow the corn mixture to cool.

5. In a mixing bowl, combine ricotta, heavy cream, eggs, and grated Parmesan. Mix until evenly incorporated.

6. Fold in the cooled corn mixture, lemon zest, and sliced chives.

7. Season generously with kosher salt and white pepper.

8. Transfer to a clean container, cover, label, date, and refrigerate until ready to use.`,

  notes: `Yield: Approximately 6–7 cups.

CHEF'S NOTES:
- Drain excess moisture from the ricotta before mixing.
- Do not brown the shallots or garlic.
- Maintain the natural sweetness and texture of the fresh corn.
- Cool the corn mixture before incorporating it into the ricotta and eggs.
- Ricotta requires generous seasoning.
- Cook filling thoroughly to 160°F before service.
- Store refrigerated at 41°F or below.

Allergens: Contains dairy and eggs.
Verify all ingredients for gluten-free compliance.`
},
{
  id: 1067,
  name: "Cranberry-Orange Coulis",
  category: "Dessert",
  tags: ["GF", "Dessert", "Sauce", "Coulis"],

  ingredients: `- 1 lb cranberries, fresh or frozen
- 3/4 cup granulated sugar
- 1 1/2 cups orange juice
- 1 cup water
- 1 Tbsp orange zest
- 1 Tbsp lemon juice
- 1/4 tsp kosher salt
- 2 Tbsp Grand Marnier (optional)`,

  instructions: `1. Combine cranberries, granulated sugar, orange juice, water, orange zest, and kosher salt in a saucepan.

2. Bring to a gentle simmer and cook for 12–15 minutes, until the cranberries burst and soften completely.

3. Carefully transfer to a Vitamix and blend until completely smooth. Use caution when blending hot liquids.

4. Pass through a fine-mesh chinois, pressing to extract as much coulis as possible.

5. Stir in lemon juice and Grand Marnier, if using.

6. Chill completely before adjusting consistency.

7. Thin with additional orange juice or water as needed to achieve a smooth, squeeze-bottle consistency.

8. Transfer to a clean container, cover, label, date, and refrigerate until service.`,

  notes: `Yield: Approximately 1 quart.
Portion Size: 3/4–1 fl oz per plate.
Shelf Life: 5–7 days refrigerated at 41°F or below, subject to proper cooling and handling.

CHEF'S NOTES:
- Cranberries contain natural pectin and will thicken considerably as they cool.
- Always adjust final consistency after chilling.
- The finished coulis should be smooth, vibrant, and tart with balanced sweetness.
- Strain thoroughly to prevent cranberry skins from clogging squeeze bottles.
- Excellent accompaniment to eggnog cheesecake and other holiday desserts.
- Contains alcohol if Grand Marnier is added.

Verify all ingredients for gluten-free compliance.`
},
{
  id: 1068,
  name: "Hot Spiced Apple Cider",
  category: "Beverage",
  tags: ["GF", "Vegan", "Beverage", "Holiday"],

  ingredients: `- 3 quarts unfiltered apple cider
- 1 orange, sliced
- 4 cinnamon sticks
- 8 whole cloves
- 2 whole star anise
- 3/4 tsp whole allspice
- 3/4 oz fresh ginger, sliced
- 1 1/2 Tbsp fresh lemon juice
- Scant 1/4 tsp kosher salt`,

  instructions: `1. Place cinnamon sticks, whole cloves, star anise, and allspice in a dry saucepan over medium heat.

2. Toast spices for 30–60 seconds, stirring frequently, until fragrant. Do not burn.

3. Add apple cider, orange slices, fresh ginger, and kosher salt.

4. Bring to a gentle simmer.

5. Simmer for 30 minutes, allowing the spices and aromatics to infuse into the cider.

6. Add fresh lemon juice and taste for balance.

7. Strain through a fine-mesh chinois to remove all spices, orange slices, and ginger.

8. Hold hot for service or cool rapidly, cover, label, date, and refrigerate.`,

  notes: `Yield: Approximately 2.8 liters (3 quarts), before evaporation.

CHEF'S NOTES:
- Use unfiltered apple cider for the best flavor and body.
- Toasting the whole spices enhances their flavor and aroma.
- Maintain a gentle simmer. Do not rapidly boil.
- Lemon juice balances the natural sweetness of the cider.
- Strain thoroughly before transferring to a beverage dispenser.
- Hold hot at 135°F or above for service.
- Store refrigerated at 41°F or below.

Non-alcoholic.
Verify all ingredients for gluten-free compliance.`
},
{
  id: 1069,
  name: "Gooey Butter Cake",
  category: "Dessert",
  tags: ["Dessert", "Baking", "Cake", "EGG", "Dairy", "Contains Gluten"],

  ingredients: `CAKE BASE:
- 2 boxes yellow cake mix (18.25 oz each)
- 2 whole eggs
- 8 oz unsalted butter, melted

FILLING:
- 12 oz cream cheese, softened
- 3 whole eggs
- 1 1/2 tsp vanilla extract
- 6 oz unsalted butter, melted
- 24 oz powdered sugar`,

  instructions: `1. Preheat oven to 325°F.

2. Grease and line a half sheet pan with parchment paper.

3. Combine yellow cake mix, eggs, and melted butter until a uniform dough forms.

4. Press the dough evenly into the bottom of the prepared sheet pan.

5. In a mixer fitted with the paddle attachment, cream together softened cream cheese and powdered sugar until smooth.

6. Slowly incorporate eggs, vanilla extract, and melted butter. Mix until smooth and thoroughly combined.

7. Pour filling over the cake base and spread evenly.

8. Bake at 325°F for 30–40 minutes, until the edges are set and lightly golden. The center should remain soft but not liquid.

9. Allow to cool completely before portioning.

10. Cover, label, date, and refrigerate until service.`,

  notes: `Yield: One half sheet pan (13 x 18 inches).

CHEF'S NOTES:
- Original recipe uses two 18.25 oz boxes of yellow cake mix, totaling 36.5 oz. Verify package weights before production.
- Press the cake base evenly to ensure consistent thickness.
- Cream cheese should be softened to prevent lumps in the filling.
- Allow melted butter to cool slightly before incorporating.
- Do not overbake. The center should retain its signature gooey texture.
- Cool completely before cutting for clean, consistent portions.
- Store covered and refrigerated at 41°F or below.

Allergens: Contains wheat, dairy, and eggs.
Verify cake mix packaging for additional allergens.`
},
{
  id: 1070,
  name: "Crispy Cheese-Stuffed Mushroom Filling",
  category: "Pantry",
  tags: ["Appetizer", "Dairy", "EGG", "Contains Gluten", "Fryer", "Batch Prep"],

  ingredients: `CHEESE FILLING:
- 60 oz low-moisture whole-milk mozzarella, shredded
- 30 oz white American cheese, small dice
- 10 oz cream cheese, softened
- 2 1/2 tsp kosher salt
- 1 1/4 tsp ground white pepper
- 1/2 tsp garlic powder

MUSHROOM PREPARATION:
- Mushroom caps, cleaned and stems removed
- All-purpose flour, as needed
- Egg wash, as needed
- Panko breadcrumbs, as needed`,

  instructions: `1. PREPARE CHEESE FILLING:
- Combine shredded mozzarella, diced white American cheese, and softened cream cheese in a mixing bowl.
- Add kosher salt, white pepper, and garlic powder.
- Mix until thoroughly incorporated and evenly distributed.
- Refrigerate until cold and firm before stuffing mushrooms.

2. STUFF AND BREAD:
- Clean mushroom caps and remove stems.
- Ensure mushroom caps are dry before stuffing.
- Stuff caps with cold cheese mixture.
- Bread each stuffed mushroom using standard breading procedure: flour, egg wash, and panko.
- Ensure mushrooms are completely coated with no exposed cheese.
- Arrange on parchment-lined sheet trays.

3. INITIAL FREEZE:
- Freeze breaded mushrooms uncovered for 20–30 minutes until firm.
- This helps set the shape and prevents cheese leakage during par-frying.

4. PAR-FRY:
- Set fryer temperature to 325°F.
- Place mushrooms into fryer cap-side down first.
- Fry for 60–75 seconds total.
- Breading should be set and lightly colored, not fully browned.
- Work in small batches to maintain oil temperature.

5. COOL:
- Remove mushrooms from fryer and drain on a wire rack.
- Do not drain on paper towels.
- Transfer to walk-in and cool rapidly, uncovered and protected from contamination.

6. FREEZE AND STORE:
- Arrange cooled mushrooms in a single layer on parchment-lined sheet trays.
- Freeze until completely solid.
- Transfer to freezer bags or covered hotel pans, separating layers with parchment paper.
- Label, date, and store frozen until service.`,

  notes: `Yield: Approximately 100 oz cheese filling (6 lb 4 oz), plus seasonings.

CHEESE RATIO:
- 60% low-moisture mozzarella: structure and stretch.
- 30% white American cheese: melt and creaminess.
- 10% cream cheese: binder and blowout prevention.

CHEF'S NOTES:
- Always work with cold cheese filling when stuffing mushrooms.
- Keep mushroom caps dry to promote breading adhesion.
- Ensure complete breading coverage to minimize cheese blowouts.
- Do not skip the initial 20–30 minute freeze before par-frying.
- Par-frying is intended to set the breading, not fully cook the mushrooms.
- Cool completely before freezing to prevent excess ice crystals.
- Do not thaw before finish-frying.
- Finish-fry thoroughly before service.

ALLERGENS:
Cheese filling contains dairy.
Finished breaded mushrooms contain dairy, wheat, and eggs.`
},
{
  id: 1071,
  name: "Yellow Curry Sauce",
  category: "Sauce",
  tags: ["Sauce", "GF", "Curry", "Fish"],

  ingredients: `- 2 large onions, diced
- 4 medium shallots, thinly sliced
- 4 garlic cloves, thinly sliced
- 1/4 cup sesame oil
- 2 1/2 tsp ground turmeric
- 2 Tbsp curry powder
- 2 Tbsp granulated sugar
- 2 cans unsweetened coconut milk
- 8 Roma tomatoes, blanched, peeled, and deseeded
- 6 Tbsp fish sauce

SACHET:
- Fresh cilantro
- Fresh thyme
- 1 jalapeño, split in half`,

  instructions: `1. PREPARE AROMATIC BASE:
- Heat sesame oil in a saucepan over medium heat.
- Add onions, shallots, and garlic.
- Sweat until softened and translucent without developing color.

2. BLOOM SPICES:
- Add sugar, curry powder, and turmeric.
- Stir continuously until fragrant.
- Do not allow spices to burn.

3. BUILD SAUCE:
- Add coconut milk, prepared Roma tomatoes, and fish sauce.
- Stir to combine and bring to a gentle simmer.

4. INFUSE AND REDUCE:
- Prepare a sachet with cilantro, thyme, and split jalapeño.
- Add sachet to sauce.
- Simmer gently until sauce reduces enough to coat the back of a spoon (nappe consistency).
- Stir periodically to prevent scorching.

5. PURÉE:
- Remove sauce from heat and allow to cool slightly.
- Remove and discard sachet.
- Carefully transfer sauce to Vitamix and blend until completely smooth.

6. FINISH:
- Taste and adjust seasoning as needed.
- Verify finished sauce consistency.

7. STORAGE:
- Cool rapidly.
- Transfer to clean containers, cover, label, and date.
- Refrigerate at 41°F or below.`,

  notes: `Yield: Measure finished batch after reduction.

CHEF'S NOTES:
- Sweat aromatics without browning to maintain a vibrant yellow color.
- Bloom curry powder and turmeric in oil to develop flavor.
- Maintain a gentle simmer to prevent coconut milk from separating.
- Finished sauce should be smooth and velvety with a balanced sweetness, mild heat, and savory depth.
- Reheat gently before service.
- Sauce is dairy-free but is NOT vegetarian or vegan due to fish sauce.

ALLERGENS:
- Fish
- Sesame

Verify curry powder, coconut milk, and fish sauce labels for gluten-free compliance.`
},
{
  id: 1072,
  name: "Eggnog French Toast Batter",
  category: "Banquet",
  tags: ["Breakfast", "Brunch", "Holiday", "GF", "EGG", "Dairy"],

  ingredients: `- 2 1/2 gallons eggnog (10 qt)
- 50 whole eggs
- 3 cups granulated sugar
- 1/2 cup vanilla extract
- 1/4 cup ground nutmeg
- 1/4 cup ground cinnamon
- 1/4 cup salt

OPTIONAL ADDITIONS:
- 1 qt heavy cream
- 1/2 cup dark rum or bourbon`,

  instructions: `1. PREPARE EGG BASE:
- Crack eggs into a large mixing container.
- Whisk thoroughly until smooth with no visible egg white streaks.

2. ADD SUGAR AND SALT:
- Add granulated sugar and salt.
- Whisk until fully dissolved.

3. INCORPORATE DAIRY:
- Slowly stream in eggnog while whisking continuously.
- Add heavy cream if using.
- Mix until evenly incorporated.

4. ADD FLAVORINGS:
- Add vanilla extract, ground nutmeg, and ground cinnamon.
- Add dark rum or bourbon if using.
- Whisk thoroughly to distribute spices evenly.

5. STRAIN:
- Pass batter through a fine-mesh chinois to remove egg strands and spice clumps.

6. STORAGE:
- Transfer to clean containers.
- Cover, label, date, and refrigerate at 41°F or below until service.

7. SERVICE:
- Keep batter cold throughout service.
- Work with smaller batches, replenishing as needed.
- Stir every 15–20 minutes to redistribute settled spices.
- Dip bread into batter, allowing it to absorb custard without becoming oversaturated.
- Cook French toast thoroughly before serving.
- Discard any remaining batter that has been used for dipping bread at the end of service.`,

  notes: `Yield: Enough batter for approximately 100 slices of French toast.
Actual yield depends on bread thickness and absorption.

CHEF'S NOTES:
- Whisk eggs thoroughly before incorporating other ingredients.
- Straining is important for consistency in large-batch production.
- Heavy cream provides a richer mouthfeel.
- Do not oversaturate bread, as this can result in a soggy center.
- Stir batter frequently during service to maintain consistent spice distribution.
- Keep batter refrigerated at 41°F or below.
- Contains alcohol if rum or bourbon is added.

ALLERGENS:
- Dairy
- Eggs
- Finished French toast contains wheat/gluten when prepared with standard bread.

Batter is gluten-free when prepared with verified gluten-free ingredients.`
},
{
  id: 1073,
  name: "Hot Chocolate Panna Cotta",
  category: "Dessert",
  tags: ["Dessert", "Chocolate", "Panna Cotta", "GF", "Dairy", "Holiday", "Banquet"],

  ingredients: `- 6 cups heavy cream
- 3 cups whole milk
- 1 1/2 cups granulated sugar
- 1 1/2 tsp salt
- 18 oz dark chocolate (55–64% cacao), chopped
- 3/4 cup cocoa powder
- 3 Tbsp vanilla extract
- 7 1/2 tsp powdered gelatin
- 9 Tbsp cold water, for blooming gelatin`,

  instructions: `1. BLOOM GELATIN:
- Sprinkle powdered gelatin evenly over cold water.
- Allow to bloom for 5 minutes.

2. HEAT DAIRY AND COCOA:
- Combine heavy cream, whole milk, granulated sugar, salt, and cocoa powder in a heavy-bottomed saucepan.
- Heat gently over medium-low heat, whisking until smooth and sugar is dissolved.
- Do not allow mixture to boil.

3. ADD CHOCOLATE:
- Add chopped dark chocolate to warm dairy mixture.
- Whisk until chocolate is completely melted and mixture is smooth and glossy.

4. INCORPORATE GELATIN:
- Remove saucepan from heat.
- Add bloomed gelatin.
- Whisk until gelatin is completely dissolved and evenly incorporated.

5. FINISH AND STRAIN:
- Add vanilla extract and whisk to combine.
- Pass mixture through a fine-mesh chinois to remove any remaining lumps and ensure a silky texture.

6. PORTION:
- Portion 1.5 fl oz into individual shooter cups.
- Refrigerate promptly.

7. CHILL AND SET:
- Refrigerate for 4–6 hours or overnight until completely set.
- Cover once chilled.
- Label, date, and refrigerate until service.`,

  notes: `Yield: Approximately 56–60 shooters.
Portion Size: 1.5 fl oz per shooter.
Verify actual finished batch volume before portioning.

CHEF'S NOTES:
- Use dark chocolate between 55–64% cacao for balanced chocolate flavor.
- Always bloom gelatin in cold water before incorporating.
- Do not boil mixture after adding gelatin.
- Strain thoroughly for a smooth, silky finished texture.
- Portion while mixture is still fluid.
- Overnight refrigeration is preferred for consistent setting.
- Finished panna cotta should be creamy and tender, not rubbery.
- Store refrigerated at 41°F or below.
- Not vegetarian due to gelatin.

ALLERGENS:
- Dairy
- Potential soy from dark chocolate

Verify chocolate and cocoa powder labels for gluten-free compliance.`
},
{
  id: 1074,
  name: "Martha Stewart Holiday Eggnog",
  category: "Beverage",
  tags: ["Beverage", "Holiday", "Christmas", "GF", "EGG", "Dairy", "Alcohol", "Banquet"],

  ingredients: `- 48 pasteurized whole eggs, separated into yolks and whites
- 4 cups granulated sugar
- 1 gallon whole milk
- 4 cups bourbon
- 1 cup cognac or brandy
- 1 gallon heavy cream
- Freshly grated nutmeg, for garnish`,

  instructions: `1. PREPARE EGGNOG BASE:
- Separate egg yolks from egg whites.
- Reserve egg whites under refrigeration.
- In a mixer fitted with the whisk attachment, beat egg yolks and granulated sugar until thick, pale, and creamy.

2. ADD MILK AND ALCOHOL:
- Gradually incorporate whole milk, bourbon, and cognac or brandy.
- Stir until thoroughly combined.
- Keep eggnog base refrigerated while preparing remaining components.

3. WHIP HEAVY CREAM:
- In a separate chilled mixing bowl, whip heavy cream until soft peaks form.
- Do not overwhip.

4. WHIP EGG WHITES:
- Using a clean mixing bowl and whisk attachment, whip pasteurized egg whites until soft peaks form.

5. COMBINE:
- Gently fold whipped heavy cream into eggnog base.
- Fold whipped egg whites into mixture.
- Work gently to maintain the light, airy consistency.

6. SERVICE:
- Transfer eggnog to a large chilled serving bowl.
- Sprinkle freshly grated nutmeg over the top.
- Serve chilled.
- Maintain cold holding at 41°F or below throughout service.`,

  notes: `Yield: Approximately 100 servings.
Actual portion size depends on finished whipped volume.

CHEF'S NOTES:
- Use pasteurized eggs suitable for whipping because this recipe is not cooked.
- Alcohol does not make raw, unpasteurized eggs safe for consumption.
- Keep all dairy and egg components cold throughout production.
- Whip cream and egg whites separately to soft peaks.
- Fold gently to preserve volume and texture.
- Prepare the eggnog base ahead of service if necessary, but incorporate whipped cream and egg whites shortly before service for best presentation.
- Freshly grated nutmeg provides the best aroma and flavor.
- Keep refrigerated at 41°F or below.

ALLERGENS:
- Dairy
- Eggs

CONTAINS ALCOHOL:
Bourbon and cognac or brandy.

Verify all ingredients for gluten-free compliance.`
},
{
  id: 1075,
  name: "Brandy Apple Cream Sauce",
  category: "Sauce",
  tags: ["Sauce", "GF", "Dairy", "Banquet", "Apple", "Alcohol"],

  ingredients: `- 3 cups shallots, finely diced (approximately 1.5 lb)
- 8 oz unsalted butter
- 2 cups brandy
- 2 qt apple cider (NOT apple juice)
- 2 qt chicken stock
- 1 qt heavy cream
- 3 Tbsp Dijon mustard
- Kosher salt, to taste
- Ground white pepper, to taste
- 2–4 Tbsp apple cider vinegar or lemon juice

OPTIONAL FINISH:
- 2–3 oz cold unsalted butter, cubed`,

  instructions: `1. REDUCE APPLE CIDER:
- Place 2 qt apple cider in a separate saucepan.
- Simmer until reduced by half, yielding 1 qt.
- Reserve for sauce preparation.
- This step concentrates apple flavor without making the finished sauce watery.

2. BUILD AROMATIC BASE:
- Melt 8 oz butter in a heavy-bottomed saucepan over medium-low heat.
- Add finely diced shallots.
- Sweat for 5–7 minutes until soft and translucent.
- Do not allow shallots to develop color.

3. DEGLAZE:
- Remove saucepan from direct flame before adding brandy.
- Add brandy and return to heat.
- Reduce until almost dry.

4. ADD STOCK AND CIDER:
- Add reserved reduced apple cider and chicken stock.
- Bring to a simmer.
- Reduce liquid by approximately one-third to concentrate flavor.

5. FINISH WITH CREAM:
- Add heavy cream.
- Simmer gently until sauce reaches nappe consistency.
- Avoid a hard boil.
- Whisk in Dijon mustard until fully incorporated.

6. BALANCE SEASONING:
- Season with kosher salt and ground white pepper.
- Add apple cider vinegar or lemon juice a little at a time.
- Taste between additions.
- Finished sauce should be savory, balanced, and lightly acidic, not overly sweet.

7. MOUNT WITH BUTTER (OPTIONAL):
- Remove sauce from direct heat.
- Gradually whisk in 2–3 oz cold cubed butter.
- Whisk until fully emulsified and glossy.
- Do not boil after mounting with butter.

8. SERVICE:
- Maintain gentle hot holding at 135°F or above.
- Portion approximately 1–1 1/8 fl oz per plate for 100 portions.
- Sauce should lightly coat the protein without drowning the plate.

9. STORAGE:
- If preparing ahead, cool rapidly before mounting with finishing butter.
- Transfer to clean containers, cover, label, and date.
- Refrigerate at 41°F or below.
- Reheat thoroughly and mount with cold butter before service.`,

  notes: `Estimated Yield: 3–3.5 qt.
Target Servings: 100 portions at approximately 1–1 1/8 fl oz each.

CHEF'S NOTES:
- Always reduce apple cider separately before building the sauce.
- Use apple cider, not apple juice.
- Sweat shallots without developing color.
- Dijon should provide subtle background flavor without dominating the sauce.
- Acidity is essential to balance the natural sweetness of the reduced cider.
- Finished sauce should coat the back of a spoon.
- Mount with cold butter immediately before service for best texture and appearance.
- Do not assume all alcohol evaporates during reduction.
- Excellent accompaniment to pork chops, pork tenderloin, roasted chicken, and turkey.

ALLERGENS:
- Dairy
- Mustard

Verify chicken stock and Dijon mustard labels for gluten-free compliance.`
},
{
  id: 1076,
  name: "Butterscotch Crème",
  category: "Dessert",
  tags: ["Dessert", "GF", "Dairy", "Alcohol", "Butterscotch"],

  ingredients: `- 3 cups heavy cream
- 2/3 cup brown sugar
- 1/2 cup single malt Scotch whisky
- Pinch of sea salt
- 2 Tbsp cornstarch
- Cold water, as needed for slurry

GARNISH:
- Fresh berries or chocolate shavings`,

  instructions: `1. BUILD CREAM BASE:
- Combine heavy cream, brown sugar, Scotch whisky, and sea salt in a heavy-bottomed saucepan.
- Heat over medium heat, stirring until brown sugar is completely dissolved.
- Reduce heat and bring to a gentle simmer.

2. PREPARE SLURRY:
- Combine cornstarch with a small amount of cold water.
- Whisk until completely smooth and free of lumps.

3. THICKEN:
- Gradually whisk cornstarch slurry into hot cream mixture.
- Bring back to a gentle simmer while stirring continuously.
- Cook until mixture is very thick and smooth and cornstarch is fully activated.
- Avoid scorching the bottom of the saucepan.

4. COOL AND SET:
- Remove from heat.
- Transfer to a shallow pan.
- Cool rapidly under refrigeration.
- Cover with plastic wrap directly against the surface to prevent a skin from forming.
- Refrigerate for at least 4 hours or until completely chilled and set.

5. SERVICE:
- Portion chilled butterscotch crème into desired serving dishes.
- Garnish with fresh berries or chocolate shavings.
- Serve chilled.`,

  notes: `Estimated Yield: Approximately 3 1/2–4 cups.
Verify finished yield after cooking.

CHEF'S NOTES:
- Use a heavy-bottomed saucepan to prevent scorching.
- Maintain a gentle simmer throughout cooking.
- Always dissolve cornstarch in cold water before adding to hot cream.
- Finished crème will continue to thicken as it cools.
- Overnight refrigeration is acceptable.
- Store covered, labeled, and dated at 41°F or below.
- This recipe is egg-free.
- Do not assume all alcohol evaporates during cooking.

ALLERGENS:
- Dairy
- Potential soy from chocolate garnish

CONTAINS ALCOHOL:
Single malt Scotch whisky.

Verify all ingredients and garnishes for gluten-free compliance.`
},
{
  id: 1077,
  name: "Cookies & Cream Peppermint Bark",
  category: "Dessert",
  tags: ["Dessert", "Chocolate", "GF", "Dairy", "Holiday", "Christmas", "Banquet"],

  ingredients: `- 3 lb dark chocolate
- 4 lb white chocolate
- 1 Tbsp peppermint extract
- 18 gluten-free Oreo cookies, crushed
- 20–24 candy canes or 12 oz crushed peppermint candy

OPTIONAL:
- 2–3 Tbsp neutral oil, if chocolate is too thick`,

  instructions: `1. PREPARE SHEET TRAY:
- Line one full sheet tray (18 x 26 inches) with parchment paper or food-safe acetate.
- Crush gluten-free Oreos into small pieces.
- Crush candy canes and reserve for topping.

2. PREPARE DARK CHOCOLATE BASE:
- Melt dark chocolate gently until completely smooth.
- Pour onto prepared sheet tray.
- Spread into a thin, even layer.
- Refrigerate for 8–10 minutes or until just barely set.
- Dark chocolate should remain slightly tacky, not completely cold or hardened.

3. PREPARE WHITE CHOCOLATE LAYER:
- Melt white chocolate gently until completely smooth.
- Stir in peppermint extract.
- Fold in crushed gluten-free Oreos.
- If necessary, incorporate a small amount of neutral oil to improve spreading consistency.

4. ASSEMBLE:
- Pour white chocolate mixture evenly over dark chocolate base.
- Spread quickly into an even layer.
- Gently tap sheet tray against counter to release trapped air bubbles.
- Sprinkle crushed peppermint candy evenly over white chocolate while still warm.

5. CHILL:
- Refrigerate for approximately 10 minutes.
- Do not over-chill, as excessive chilling can cause cracking and layer separation.

6. CUT AND PORTION:
- Transfer sheet tray to freezer for 5 minutes immediately before cutting.
- Remove from freezer and cut into desired portions while chocolate is firm but not brittle.
- Complete cutting within 10–15 minutes of final chilling.

7. STORAGE:
- Transfer portions to airtight containers.
- Separate layers with parchment paper.
- Label and date.
- Store in a cool, dry environment away from heat and moisture.`,

  notes: `Yield: One full sheet tray (18 x 26 inches).
Estimated Portions: 120–150 pieces, depending on cut size.

CHEF'S NOTES:
- The dark chocolate base must remain slightly tacky when applying the white chocolate layer.
- If the dark chocolate becomes completely cold and hard, the layers may separate during cutting.
- Do not overheat white chocolate.
- Use oil-based peppermint flavoring when possible to minimize the risk of chocolate seizing.
- Neutral oil is optional; excessive oil can soften the finished bark.
- Distribute Oreo pieces evenly throughout the white chocolate layer.
- Apply crushed peppermint before white chocolate begins to set.
- Do not exceed the recommended 5-minute freezer period before cutting.
- Avoid condensation during storage.
- For best room-temperature stability and snap, properly temper both chocolates.

ALLERGENS:
- Dairy
- Soy, depending on chocolate and cookie ingredients

GLUTEN-FREE PREPARATION:
- Use certified gluten-free Oreo cookies.
- Verify dark chocolate, white chocolate, peppermint candy, and flavoring labels for gluten-free compliance.
- Prevent cross-contact with gluten-containing ingredients during production.`
},
{
  id: 1078,
  name: "Gluten-Free Cranberry-Orange Almond Cake",
  category: "Dessert",
  tags: ["Dessert", "GF", "NUTS", "EGG", "Dairy", "Baking", "Holiday", "Christmas"],

  ingredients: `ALMOND CAKE:
- 12 oz almond flour, finely ground
- 4 oz Bob's Red Mill Gluten-Free 1-to-1 Baking Flour
- 10 oz unsalted butter, softened
- 10 oz granulated sugar
- 5 large whole eggs
- 4 oz sour cream
- 2 fl oz fresh orange juice
- 2 Tbsp orange zest
- 2 tsp vanilla extract
- 1/2 tsp almond extract
- 2 tsp gluten-free baking powder
- 1/2 tsp kosher salt
- 8 oz fresh or frozen cranberries
- 1 oz granulated sugar, for cranberries

CRANBERRY-ORANGE COMPOTE:
- 1 lb fresh cranberries
- 6 oz granulated sugar
- 8 fl oz fresh orange juice
- 1 Tbsp orange zest
- 1 cinnamon stick
- 4 fl oz water
- 1 fl oz Grand Marnier (optional)`,

  instructions: `ALMOND CAKE:

1. PREPARE PANS:
- Preheat oven to 325°F.
- Grease twelve 4-inch individual cake molds or similar baking vessels.
- Line bottoms with parchment paper.

2. CREAM BUTTER AND SUGAR:
- Using a mixer fitted with the paddle attachment, cream softened butter and 10 oz granulated sugar.
- Mix for approximately 4–5 minutes until light and fluffy.

3. ADD EGGS:
- Incorporate eggs one at a time.
- Scrape down bowl between additions.
- Ensure each egg is fully incorporated before adding the next.

4. ADD FLAVORINGS:
- Add orange zest, vanilla extract, and almond extract.
- Mix until evenly incorporated.

5. COMBINE DRY INGREDIENTS:
- In a separate bowl, whisk together almond flour, gluten-free baking flour, baking powder, and kosher salt.

6. FINISH BATTER:
- Alternate adding dry ingredients with sour cream and orange juice.
- Mix just until incorporated.
- Scrape bowl as needed to ensure even distribution.

7. PREPARE CRANBERRIES:
- Toss cranberries with remaining 1 oz granulated sugar.
- Gently fold approximately two-thirds of cranberries into batter.
- Reserve remaining cranberries for topping.

8. PORTION:
- Divide batter evenly among prepared molds.
- Fill molds approximately two-thirds full.
- Scatter remaining cranberries evenly over tops.

9. BAKE:
- Bake at 325°F for 25–35 minutes, depending on mold depth.
- Finished cakes should be golden and register approximately 200–205°F internally.

10. COOL:
- Allow cakes to rest in molds for 10 minutes before unmolding.
- Transfer to wire racks to finish cooling.


CRANBERRY-ORANGE COMPOTE:

1. COMBINE INGREDIENTS:
- Combine cranberries, granulated sugar, orange juice, orange zest, cinnamon stick, and water in a saucepan.

2. SIMMER:
- Bring mixture to a gentle simmer.
- Cook for 10–15 minutes until cranberries begin to burst and liquid thickens.
- Stir periodically to prevent scorching.
- Retain some whole cranberries for texture.

3. FINISH:
- Remove and discard cinnamon stick.
- Stir in Grand Marnier, if using.
- Taste and verify balance.
- Compote should remain slightly tart to complement the richness of the almond cake.

4. COOL AND STORE:
- Cool rapidly.
- Transfer to a clean container.
- Cover, label, and date.
- Refrigerate at 41°F or below until service.


SERVICE:
- Serve individual almond cakes with cranberry-orange compote.`,

  notes: `CAKE YIELD:
12 individual 4-inch almond cakes.

COMPOTE YIELD:
Approximately 1 qt. Verify actual yield after cooking.

BAKING PARAMETERS:
- Temperature: 325°F
- Time: 25–35 minutes
- Internal temperature: 200–205°F

CHEF'S NOTES:
- Use finely ground almond flour for a consistent, tender crumb.
- Use Bob's Red Mill Gluten-Free 1-to-1 Baking Flour, not the Gluten-Free All-Purpose Baking Flour.
- Butter and eggs should be at room temperature for proper emulsification.
- If using frozen cranberries, incorporate directly from frozen to minimize bleeding into batter.
- Do not overmix finished batter.
- Allow cakes to rest before unmolding to prevent breakage.
- Compote will continue to thicken as it cools.
- Keep compote slightly tart to balance the richness of the almond cake.
- Grand Marnier is optional and adds alcohol to the finished compote.

ALLERGENS:
- Tree nuts (almonds)
- Dairy
- Eggs

GLUTEN-FREE PREPARATION:
- Verify all packaged ingredients for gluten-free compliance.
- Use clean mixing bowls, utensils, baking molds, and work surfaces.
- Prevent cross-contact with gluten-containing flour during production and storage.`
},
{
  id: 1079,
  name: "Horseradish Cream (Parsley)",
  category: "Sauce",
  tags: ["Sauce", "Cold", "GF", "NUT-FREE", "EGG", "Dairy", "Pantry", "Expo", "Steak Accompaniment"],

  ingredients: `- 2 cups sour cream
- 2 cups mayonnaise
- 1/2 cup prepared horseradish, drained
- 1/4 cup lemon juice
- 1 1/2 tsp kosher salt
- 1/4 tsp ground black pepper
- 2 tsp Worcestershire sauce
- 1/2 tsp Tabasco, or to taste
- 1/4–1/3 cup fresh parsley, finely chopped

OPTIONAL:
- Fresh lemon zest, to taste`,

  instructions: `1. PREPARE BASE:
- Combine sour cream, mayonnaise, and lemon juice in a mixing bowl.
- Whisk until completely smooth.

2. SEASON:
- Add prepared horseradish, kosher salt, black pepper, Worcestershire sauce, and Tabasco.
- Whisk until thoroughly incorporated.

3. FINISH:
- Fold in finely chopped fresh parsley.
- Add lemon zest if using.
- Taste and adjust seasoning and horseradish intensity as needed.

4. REST:
- Cover and refrigerate for a minimum of 30 minutes before service.
- Taste again after resting and adjust seasoning if necessary.

5. STORAGE AND SERVICE:
- Transfer to a clean container.
- Cover, label, and date.
- Refrigerate at 41°F or below.
- Stir before transferring to service containers.`,

  notes: `Estimated Yield: Approximately 5 cups (1 1/4 qt).
Station: Pantry / Expo.

CHEF'S NOTES:
- Use prepared horseradish, not prepared creamy horseradish sauce.
- Drain excess liquid from horseradish before incorporating to maintain consistency.
- Horseradish intensity may vary by brand.
- Finished sauce should be creamy, tangy, herbaceous, and have a noticeable horseradish bite.
- Finely chop parsley to maintain a smooth, consistent texture.
- Allow flavors to develop for at least 30 minutes before service.
- Serve cold alongside prime rib, beef tenderloin, grilled steaks, or roast beef.

ALLERGENS:
- Dairy
- Eggs
- Fish (anchovies in traditional Worcestershire sauce)

GLUTEN-FREE PREPARATION:
- Verify Worcestershire sauce, mayonnaise, and prepared horseradish labels for gluten-free compliance.
- Prevent cross-contact with gluten and nuts during preparation.`
},
{
  id: 1080,
  name: "Roasted Nuts & Dried Fruit Snack Mix",
  category: "Pantry",
  tags: ["Pantry", "Snack", "GF", "NUTS", "Banquet"],

  ingredients: `- 1 cup cashews
- 1 cup walnuts, broken into large pieces
- 3/4 cup pistachios, shelled
- 1/2 cup sunflower seeds, shelled
- 2–2 1/2 cups assorted dried fruit
- 1 1/2 Tbsp neutral oil or melted butter
- 1–1 1/2 tsp kosher salt`,

  instructions: `1. PREPARE OVEN:
- Preheat oven to 325°F.
- Line a sheet tray with parchment paper.

2. SEASON NUTS AND SEEDS:
- Combine cashews, walnuts, pistachios, and sunflower seeds in a mixing bowl.
- Add neutral oil or melted butter and kosher salt.
- Toss until evenly coated.

3. ROAST:
- Spread nut and seed mixture evenly across prepared sheet tray in a single layer.
- Roast at 325°F for 8–12 minutes.
- Stir approximately 5–6 minutes into roasting.
- Remove when fragrant and lightly toasted.
- Watch pistachios and sunflower seeds closely, as they can brown quickly.

4. COOL:
- Allow roasted nuts and seeds to cool completely on sheet tray.

5. FINISH MIX:
- Combine cooled nuts and seeds with assorted dried fruit.
- Toss gently until evenly distributed.
- Taste and adjust salt if necessary.

6. PORTION:
- Divide mixture evenly among 10 snack cups.

7. STORAGE:
- Store in an airtight container in a cool, dry location.
- Label and date.
- Protect from moisture to maintain crispness.`,

  notes: `Yield: Approximately 10 snack cups.
Estimated Batch Volume: 5 1/4–5 3/4 cups.
Portion Size: Approximately 4–4 1/2 fl oz by volume.

CHEF'S NOTES:
- Use raw, unsalted nuts and seeds for consistent seasoning.
- Do not roast dried fruit with nuts and seeds.
- Allow roasted ingredients to cool completely before adding dried fruit.
- Roast until fragrant rather than waiting for heavy browning.
- Dried fruit selection may vary based on availability.
- Use neutral oil for a dairy-free and vegan preparation.
- Melted butter provides a richer flavor but introduces dairy.

ALLERGENS:
- Tree nuts (cashews, walnuts, pistachios)
- Dairy, if using butter
- Potential sulfites from dried fruit

Verify packaged ingredients for gluten-free compliance and additional allergens.`
},
{
  id: 1081,
  name: "Honey & Rosemary Roasted Mixed Nuts",
  category: "Pantry",
  tags: ["Pantry", "Snack", "GF", "NUTS", "Dairy", "Banquet"],

  ingredients: `- 1 lb 3 oz raw cashews
- 14.4 oz raw almonds
- 12 oz raw walnuts
- 12 oz raw pistachios, shelled
- 1/4 cup + 2 1/2 tsp honey
- 1.8 oz unsalted butter, melted
- 2 Tbsp + 1 tsp brown sugar
- 1 Tbsp fresh rosemary, finely minced
- 2 tsp kosher salt
- 1/2 tsp smoked paprika
- 1/4 tsp cayenne pepper
- 1/4 tsp ground black pepper

OPTIONAL FINISH:
- Flaky sea salt, to taste`,

  instructions: `1. PREPARE OVEN:
- Preheat convection or combi oven to 300°F.
- Set fan speed to low.
- Set humidity to 0%.
- Line two full sheet trays with parchment paper.

2. COMBINE NUTS:
- Combine raw cashews, almonds, walnuts, and pistachios in a large mixing bowl.

3. PREPARE GLAZE:
- Combine honey, melted butter, brown sugar, minced rosemary, kosher salt, smoked paprika, cayenne, and black pepper in a small saucepan.
- Warm gently, stirring until ingredients are evenly incorporated.

4. COAT NUTS:
- Pour warm honey-rosemary mixture over mixed nuts.
- Toss thoroughly until all nuts are evenly coated.
- Divide between prepared sheet trays.
- Spread into an even single layer.

5. ROAST:
- Roast at 300°F for 20–30 minutes.
- Stir every 8–10 minutes to promote even roasting.
- Remove when nuts are golden and fragrant.
- Monitor closely toward the end of cooking to prevent burning.

6. COOL:
- Allow nuts to cool completely on sheet trays.
- Break apart any large clusters once cooled.
- Taste and adjust seasoning with flaky sea salt if desired.

7. PORTION:
- Portion into 5 oz servings by weight.
- Target 12 individual snack cups.

8. STORAGE:
- Transfer completely cooled nuts to airtight containers.
- Label and date.
- Store at room temperature in a cool, dry location.
- Protect from moisture to maintain crispness.`,

  notes: `Target Yield: 3.75 lb finished product.
Target Portions: 12 servings at 5 oz each.
Verify finished batch weight before portioning.

COMBI OVEN SETTINGS:
- Mode: Dry heat / convection
- Temperature: 300°F
- Fan speed: Low
- Humidity: 0%
- Cooking time: 20–30 minutes

CHEF'S NOTES:
- Use raw, unsalted nuts for consistent seasoning.
- Finely mince rosemary to ensure even distribution.
- Warm glaze gently without caramelizing the sugar.
- Avoid overcrowding sheet trays.
- Honey and brown sugar can burn quickly toward the end of roasting.
- Nuts will become crispier as they cool.
- Do not package while warm, as trapped moisture will soften the nuts.
- Finished nuts should have a balanced sweet, savory, herbaceous flavor with subtle heat.

ALLERGENS:
- Tree nuts (cashews, almonds, walnuts, pistachios)
- Dairy

Verify packaged ingredients for gluten-free compliance.`
},
{
  id: 1082,
  name: "Potato Pavé",
  category: "Pantry",
  tags: ["Starch", "Potato", "GF", "Dairy", "Vegetarian", "Banquet", "Saute"],

  ingredients: `- 10 lb russet potatoes
- 2 1/2 lb unsalted butter, melted
- 2 1/2 Tbsp kosher salt
- 1 1/2 tsp ground white pepper`,

  instructions: `1. PREPARE PAN:
- Line a 2-inch hotel pan with parchment paper.
- Leave a generous parchment overhang on the sides for easy removal.
- Lightly brush parchment with melted butter.

2. PREPARE POTATOES:
- Peel russet potatoes.
- Using a mandoline, slice potatoes to 1/16-inch thickness.
- Keep slices stacked neatly.
- DO NOT rinse sliced potatoes. Natural potato starch is essential for binding the layers.

3. SEASON AND LAYER:
- Reserve approximately 1/2 cup melted butter for finishing.
- Gently toss sliced potatoes with remaining melted butter, kosher salt, and white pepper.
- Arrange potato slices tightly in prepared hotel pan, overlapping slightly.
- Press gently every few layers to eliminate air pockets.
- Keep layers straight and even throughout assembly.
- Brush top layer with reserved melted butter.

4. BAKE:
- Cover tightly with parchment paper and aluminum foil.
- Bake at 325°F for 90–105 minutes.
- Test doneness by inserting a knife through the center.
- Knife should slide through all layers without resistance.
- Potatoes should be completely tender without browning.

5. PRESS:
- While potatoes are still hot, place parchment paper directly over surface.
- Place another hotel pan directly on top.
- Add 10–15 lb of evenly distributed weight.
- Allow to rest at room temperature for no more than 30 minutes.
- Transfer to walk-in and cool rapidly while maintaining pressure.
- Refrigerate overnight, minimum 8 hours.

6. CUT AND PORTION:
- Remove weights and top hotel pan.
- Carefully lift chilled potato pave from pan using parchment overhang.
- Trim uneven edges.
- Cut into uniform rectangular portions approximately 2 x 1 1/2 x 1 1/2 inches.
- Target 28 portions.
- Keep refrigerated until final roasting.

7. FINAL ROAST:
- Preheat convection oven to 425°F.
- Arrange portions on a parchment-lined sheet tray.
- Brush lightly with melted butter.
- Roast for 15–20 minutes, flipping once halfway through cooking.
- Finished portions should be golden brown and crispy on the exterior, tender and hot throughout.

8. SERVICE:
- Serve immediately after final roasting for best texture.
- Avoid covering finished portions, as trapped steam will soften crispy surfaces.`,

  notes: `TARGET YIELD:
- 28 portions
- 24 guests plus 4 buffer portions
- Portion dimensions: Approximately 2 x 1 1/2 x 1 1/2 inches

INITIAL BAKE:
- Temperature: 325°F
- Time: 90–105 minutes
- Covered

PRESSING:
- Weight: 10–15 lb
- Refrigeration: Minimum 8 hours, preferably overnight

FINAL ROAST:
- Temperature: 425°F convection
- Time: 15–20 minutes
- Flip once

RECIPE COST:
- Total batch cost: $9.76
- Cost per portion at 28 portions: $0.35
- Effective cost per guest at 24 guests: $0.41

CHEF'S NOTES:
- Russet potatoes provide the starch necessary for proper lamination.
- Never rinse potatoes after slicing.
- Consistent 1/16-inch slices are critical.
- Keep layers straight and tightly packed.
- Potatoes must be completely tender before pressing.
- Overnight pressing is essential for clean cuts and structural integrity.
- Always portion while thoroughly chilled.
- Final roasting develops the crispy exterior.
- Cool cooked potatoes from 135°F to 70°F within 2 hours and to 41°F or below within 6 hours total.
- Store covered, labeled, and dated at 41°F or below.

ALLERGENS:
- Dairy

Gluten-free when prepared without cross-contact.`
},
{
  id: 1083,
  name: "Roasted Grapes",
  category: "Pantry",
  tags: ["Pantry", "GF", "Vegan", "Vegetarian", "Dairy-Free", "NUT-FREE", "Garnish", "Fruit"],

  ingredients: `- 1 lb seedless grapes, red or black preferred
- 1 Tbsp olive oil
- 1/2 tsp kosher salt
- 1 tsp fresh thyme leaves or 1/2 tsp dried thyme

OPTIONAL ADDITIONS:
- 1–2 tsp balsamic vinegar or sherry vinegar
- 1–2 tsp honey or maple syrup`,

  instructions: `1. PREPARE OVEN:
- Preheat oven to 400°F.
- Line a sheet tray or small roasting pan with parchment paper.

2. PREPARE GRAPES:
- Rinse grapes thoroughly and dry completely.
- Remove grapes from stems or leave in small clusters, depending on intended presentation.
- Arrange grapes on prepared sheet tray.

3. SEASON:
- Drizzle grapes with olive oil.
- Season with kosher salt and thyme.
- Toss gently until evenly coated.
- Add optional vinegar, honey, or maple syrup before roasting, if desired.
- Spread grapes into a single layer.

4. ROAST:
- Roast at 400°F for 15–20 minutes.
- Gently shake pan halfway through cooking.
- Grapes should be slightly blistered, beginning to collapse, and releasing their natural juices.
- Avoid overcooking to the point where grapes lose their shape completely.

5. FINISH:
- Remove from oven.
- If not added before roasting, finish with optional vinegar, honey, or maple syrup.
- Taste and adjust seasoning as needed.
- Reserve any accumulated roasting juices.

6. STORAGE:
- If not serving immediately, cool rapidly.
- Transfer grapes and accumulated juices to a clean container.
- Cover, label, and date.
- Refrigerate at 41°F or below.`,

  notes: `Yield: Approximately 2–3 cups roasted grapes, depending on grape size and moisture loss.

OVEN SETTINGS:
- Temperature: 400°F
- Cooking time: 15–20 minutes

CHEF'S NOTES:
- Red or black seedless grapes provide the best color and presentation.
- Dry grapes thoroughly before seasoning to promote roasting rather than steaming.
- Balsamic vinegar provides a deeper, sweeter finish.
- Sherry vinegar provides a brighter, more acidic finish.
- Honey or maple syrup may be used for additional sweetness.
- Reserve roasting juices for additional flavor during service.
- Excellent for crostini, cheese boards, salads, roasted meats, and composed appetizers.
- Serve warm, chilled, or at room temperature as appropriate.
- Omit honey or substitute maple syrup for vegan preparation.

ALLERGENS:
- No major allergens in the base recipe.
- Potential sulfites from optional vinegar.

Verify packaged ingredients for gluten-free compliance.`
},
{
  id: 1084,
  name: "Spicy Candied Pecans",
  category: "Pantry",
  tags: ["Pantry", "GF", "NUTS", "EGG", "Dairy-Free", "Salad", "Garnish", "Snack"],

  ingredients: `- 5 lb pecans
- 10 egg whites
- 5 cups granulated sugar
- 3 Tbsp + 1 tsp salt
- 1/4 cup + 1 Tbsp ground cinnamon
- 3 Tbsp + 1 tsp ground ginger
- 3 Tbsp + 1 tsp ground cardamom
- 2 Tbsp + 1 1/2 tsp ground allspice
- 1 Tbsp + 2 tsp ground coriander
- 1 tsp cayenne pepper`,

  instructions: `1. PREPARE OVEN:
- Preheat oven to 325°F.
- Line full sheet trays with parchment paper.

2. PREPARE SPICE MIXTURE:
- Combine granulated sugar, salt, cinnamon, ginger, cardamom, allspice, coriander, and cayenne pepper in a mixing bowl.
- Mix thoroughly to ensure even spice distribution.

3. COAT PECANS:
- Place pecans in a large mixing bowl.
- Add egg whites and toss until pecans are evenly coated.
- Add sugar and spice mixture.
- Toss thoroughly until all pecans are evenly coated.

4. PREPARE SHEET TRAYS:
- Divide coated pecans among prepared sheet trays.
- Spread into an even single layer.
- Avoid overcrowding trays.

5. BAKE:
- Bake at 325°F.
- Check pecans after 7 minutes.
- Stir gently to promote even cooking.
- Continue baking, checking frequently, until coating is set and pecans are fragrant and lightly toasted.
- Avoid burning sugar coating.

6. COOL:
- Remove from oven and allow pecans to cool completely on sheet trays.
- Break apart any large clusters once cooled.
- Pecans will become crispier as they cool.

7. STORAGE:
- Transfer completely cooled pecans to airtight containers.
- Label and date.
- Store in a cool, dry location at room temperature.
- Protect from moisture to maintain crispness.`,

  notes: `Estimated Yield: Approximately 7–8 lb finished candied pecans.
Verify finished batch weight after baking and cooling.

OVEN SETTINGS:
- Temperature: 325°F
- Initial check: 7 minutes
- Continue baking until sugar coating is set and dry.

CHEF'S NOTES:
- Use raw, unsalted pecans for consistent seasoning.
- Egg whites should coat the pecans evenly; whipping to peaks is not necessary.
- Thoroughly combine sugar and spices before adding to pecans.
- Avoid overcrowding sheet trays to ensure even cooking.
- Monitor closely because the high sugar content can cause rapid browning.
- Allow pecans to cool completely before packaging.
- Excellent for salads, cheese boards, dessert garnishes, and snack mixes.

ALLERGENS:
- Tree nuts (pecans)
- Eggs

Verify packaged spices for gluten-free compliance.
Prevent cross-contact with other ingredients during production.`
},
{
  id: 1085,
  name: "Tomato Bacon Jam",
  category: "Pantry",
  tags: ["Pantry", "GF", "Dairy-Free", "Pork", "Condiment", "Sandwich", "Alcohol"],

  ingredients: `- 8 oz bacon, diced
- 1/2 cup yellow onion, minced
- 1 Tbsp garlic, minced
- 2 Tbsp bourbon (Jim Beam)
- 2 Tbsp brown sugar
- 1/4 cup apricot preserves
- 2 Tbsp balsamic vinegar
- 1 lb diced tomatoes
- 1 1/2 tsp tomato paste
- 1 1/2 tsp apple cider vinegar`,

  instructions: `1. RENDER BACON:
- Place diced bacon in a heavy-bottomed saucepan over medium heat.
- Render until bacon begins to brown.
- Drain excess bacon fat if necessary, leaving enough to cook aromatics.

2. ADD AROMATICS:
- Add minced yellow onion.
- Sweat until translucent.
- Add minced garlic and cook until fragrant.

3. DEGLAZE:
- Remove saucepan from direct flame before adding bourbon.
- Add Jim Beam bourbon and return to heat.
- Scrape bottom of pan to incorporate any fond.
- Allow bourbon to reduce.

4. ADD TOMATOES:
- Add diced tomatoes and tomato paste.
- Stir until thoroughly incorporated.
- Simmer until excess tomato liquid has reduced.

5. FINISH JAM:
- Add brown sugar, apricot preserves, balsamic vinegar, and apple cider vinegar.
- Stir thoroughly.
- Simmer gently for approximately 10 minutes, stirring periodically.
- Cook until mixture reaches a thick, spreadable jam consistency.

6. COOL AND STORE:
- Remove from heat and cool rapidly.
- Transfer to a clean container.
- Cover, label, and date.
- Refrigerate at 41°F or below.`,

  notes: `Yield: Approximately 2 cups (1 pint).

CHEF'S NOTES:
- Render bacon without allowing it to become excessively crispy.
- Drain excess bacon fat to prevent a greasy finished jam.
- Reduce tomato liquid before adding sugar and preserves.
- Stir frequently during final reduction to prevent scorching.
- Finished jam should have a balanced sweet, savory, smoky, and acidic flavor.
- Jam will thicken further as it cools.
- Excellent for burgers, sandwiches, crostini, and grilled meats.
- This product is not shelf-stable and must remain refrigerated.
- Do not assume all alcohol evaporates during cooking.

ALLERGENS:
- No major allergens in the base recipe, subject to ingredient verification.

Verify bacon, apricot preserves, tomato paste, and vinegar labels for gluten-free compliance.`
},

];



export default function App() {
  const [recipes] = useState<Recipe[]>(
  sampleRecipes.filter((recipe): recipe is Recipe => recipe !== undefined)
);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Recipe | null>(null);

const filtered = recipes.filter((r) => {
  const matchesSearch = r.name
    .toLowerCase()
    .includes(search.toLowerCase());

  if (!selectedFilter) return matchesSearch;

  const matchesCategory = r.category === selectedFilter;
  const matchesTag = r.tags.includes(selectedFilter);

  return matchesSearch && (matchesCategory || matchesTag);
});

const categories = Array.from(
  new Set(recipes.map(r => r.category))
).sort();

const tags = Array.from(
  new Set(recipes.flatMap(r => r.tags))
).sort();

  return (
    <div style={{ padding: 20, fontFamily: "Arial", background: "#111827", color: "white", minHeight: "100vh" }}>
      <h1>RGCC Recipes</h1>

      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: 8, width: "100%", marginBottom: 20 }}
      />
<div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
  <button onClick={() => setSelectedFilter(null)}>
    All
  </button>

  {categories.map(cat => (
    <button key={cat} onClick={() => setSelectedFilter(cat)}>
      {cat}
    </button>
  ))}

  {tags.map(tag => (
    <button key={tag} onClick={() => setSelectedFilter(tag)}>
      #{tag}
    </button>
  ))}
</div>

      {!selected && (
        <div>
          {filtered.map(recipe => (
            <div
              key={recipe.id}
              onClick={() => setSelected(recipe)}
              style={{
                padding: 12,
                marginBottom: 10,
                background: "#1f2937",
                cursor: "pointer",
                borderRadius: 6
              }}
            >
              <strong>{recipe.name}</strong>
              <div style={{ fontSize: 12, opacity: 0.7 }}>
                {recipe.category} | {recipe.tags.join(", ")}
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div>
          <button onClick={() => setSelected(null)} style={{ marginBottom: 10 }}>
            ← Back
          </button>

          <h2>{selected.name}</h2>
          <p><strong>Category:</strong> {selected.category}</p>
          <p><strong>Tags:</strong> {selected.tags.join(", ")}</p>

          <h3>Ingredients</h3>
          <p>{selected.ingredients}</p>

          <h3>Instructions</h3>
          <p>{selected.instructions}</p>
        </div>
      )}
    </div>
  );
}
