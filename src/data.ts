import { Meal } from './types';

/**
 * Curated list of high-quality recipe definitions scaled for 1 person.
 * We can dynamically scale quantities and costs based on the number of people.
 */
export const RECIPES_DATABASE: Meal[] = [
  // --- BREAKFASTS ---
  {
    id: 'b1',
    type: 'breakfast',
    title: 'Oatmeal Berry Bowl',
    description: 'Warm, comforting oats topped with fresh sweet berries and a sprinkle of wholesome seeds.',
    prepTime: 3,
    cookTime: 5,
    equipmentUsed: ['stove', 'microwave'],
    dietType: 'vegan', // Vegan also satisfies vegetarian & none
    allergens: [],
    cuisine: 'american',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_oats', name: 'Rolled Oats', quantity: 50, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.01 },
      { id: 'ing_water', name: 'Water or Almond Milk', quantity: 150, unit: 'ml', category: 'Pantry/Dry', estimatedCostPerUnit: 0.002 },
      { id: 'ing_berries', name: 'Fresh Berries (Strawberries/Blueberries)', quantity: 40, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.025 },
      { id: 'ing_honey', name: 'Maple Syrup or Honey', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.20 },
      { id: 'ing_seeds', name: 'Chia or Flax Seeds', quantity: 1, unit: 'tsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 }
    ],
    instructions: [
      'In a small pot or microwave-safe bowl, combine rolled oats and milk/water.',
      'Heat on stove over medium heat for 5 minutes, stirring occasionally, or microwave for 2 minutes.',
      'Pour oats into a serving bowl.',
      'Wash fresh berries and arrange them beautifully over the warm oatmeal.',
      'Drizzle with maple syrup or honey and sprinkle with chia seeds before serving.'
    ]
  },
  {
    id: 'b2',
    type: 'breakfast',
    title: 'Scrambled Eggs with Spinach & Toast',
    description: 'Protein-packed breakfast with fresh spinach scrambled eggs and crispy buttered toast.',
    prepTime: 5,
    cookTime: 5,
    equipmentUsed: ['stove'],
    dietType: 'vegetarian',
    allergens: ['eggs', 'gluten', 'dairy'],
    cuisine: 'american',
    isLeftoverOptimized: false,
    ingredients: [
      { id: 'ing_eggs', name: 'Fresh Eggs', quantity: 2, unit: 'pcs', category: 'Dairy/Cold', estimatedCostPerUnit: 0.30 },
      { id: 'ing_spinach', name: 'Baby Spinach', quantity: 30, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.015 },
      { id: 'ing_bread', name: 'Whole Wheat Bread Slice', quantity: 1, unit: 'pcs', category: 'Pantry/Dry', estimatedCostPerUnit: 0.15 },
      { id: 'ing_butter', name: 'Salted Butter', quantity: 10, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.015 },
      { id: 'ing_salt_pepper', name: 'Salt and Black Pepper', quantity: 1, unit: 'pinch', category: 'Spices/Baking', estimatedCostPerUnit: 0.02 }
    ],
    instructions: [
      'Crack eggs into a bowl, add a pinch of salt and black pepper, and whisk until smooth.',
      'Melt half of the butter in a pan over medium-low heat.',
      'Add baby spinach and sauté for 1 minute until slightly wilted.',
      'Pour the whisked eggs into the pan; cook slowly, folding gently with a spatula until soft curds form (about 2-3 minutes).',
      'Toast your wheat bread slice, spread with the remaining butter, and serve with the warm spinach eggs.'
    ]
  },
  {
    id: 'b3',
    type: 'breakfast',
    title: 'Keto Avocado Baked Egg',
    description: 'A decadent and low-carb keto-friendly breakfast cooked directly in avocado halves.',
    prepTime: 4,
    cookTime: 12,
    equipmentUsed: ['oven'],
    dietType: 'keto',
    allergens: ['eggs'],
    cuisine: 'american',
    isLeftoverOptimized: false,
    ingredients: [
      { id: 'ing_avocado', name: 'Ripe Avocado', quantity: 1, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 1.20 },
      { id: 'ing_eggs', name: 'Fresh Eggs', quantity: 1, unit: 'pcs', category: 'Dairy/Cold', estimatedCostPerUnit: 0.30 },
      { id: 'ing_chives', name: 'Chopped Chives', quantity: 5, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.04 },
      { id: 'ing_oil', name: 'Olive Oil', quantity: 1, unit: 'tsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.05 },
      { id: 'ing_salt_pepper', name: 'Salt and Black Pepper', quantity: 1, unit: 'pinch', category: 'Spices/Baking', estimatedCostPerUnit: 0.02 }
    ],
    instructions: [
      'Preheat your oven or toaster oven to 400°F (200°C).',
      'Cut the ripe avocado in half and remove the pit. Scoop out a small spoonful of flesh from the center of each half to create a slightly larger nest.',
      'Place avocado halves on a small baking sheet. Drizzle with olive oil and season with salt.',
      'Crack a fresh egg into each avocado hollow (if using small halves, pour part of yolk/white in first).',
      'Bake in the preheated oven for 12 minutes, or until the whites are set but yolks remain creamy.',
      'Garnish with freshly chopped chives and black pepper before serving hot.'
    ]
  },
  {
    id: 'b4',
    type: 'breakfast',
    title: 'Green Energy Power Smoothie',
    description: 'Refreshing, nutrient-dense breakfast smoothie packed with greens, fruits, and seeds.',
    prepTime: 4,
    cookTime: 0,
    equipmentUsed: ['blender'],
    dietType: 'vegan',
    allergens: [],
    cuisine: 'american',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_banana', name: 'Banana', quantity: 1, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 0.25 },
      { id: 'ing_spinach', name: 'Baby Spinach', quantity: 40, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.015 },
      { id: 'ing_almond_milk', name: 'Unsweetened Almond Milk', quantity: 200, unit: 'ml', category: 'Pantry/Dry', estimatedCostPerUnit: 0.003 },
      { id: 'ing_peanut_butter', name: 'Creamy Peanut Butter', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.15 },
      { id: 'ing_hemp_seeds', name: 'Hemp Seeds', quantity: 1, unit: 'tsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.08 }
    ],
    instructions: [
      'Peel the ripe banana and break it into pieces.',
      'Add banana, fresh baby spinach, creamy peanut butter, almond milk, and hemp seeds to your blender.',
      'Blend on high speed for 1-2 minutes until completely smooth, velvety, and vibrant green.',
      'Pour into a tall glass and enjoy immediately as a refreshing morning boost.'
    ]
  },
  {
    id: 'b5',
    type: 'breakfast',
    title: 'Vegan Tofu Scramble',
    description: 'Classic high-protein scramble using extra firm organic tofu, lightly seasoned with turmeric.',
    prepTime: 5,
    cookTime: 7,
    equipmentUsed: ['stove'],
    dietType: 'vegan',
    allergens: ['soy'],
    cuisine: 'american',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_tofu', name: 'Extra Firm Tofu', quantity: 150, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.006 },
      { id: 'ing_spinach', name: 'Baby Spinach', quantity: 20, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.015 },
      { id: 'ing_turmeric', name: 'Ground Turmeric', quantity: 0.25, unit: 'tsp', category: 'Spices/Baking', estimatedCostPerUnit: 0.05 },
      { id: 'ing_onion_powder', name: 'Onion Powder', quantity: 0.25, unit: 'tsp', category: 'Spices/Baking', estimatedCostPerUnit: 0.04 },
      { id: 'ing_oil', name: 'Olive Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 }
    ],
    instructions: [
      'Drain the tofu and press gently with a paper towel to remove excess liquid.',
      'Heat olive oil in a skillet or pan over medium-high heat.',
      'Crumble the tofu directly into the pan using your hands or a fork.',
      'Add turmeric, onion powder, salt, and pepper. Stir-fry for 4-5 minutes until the tofu is yellow and starts to golden.',
      'Toss in Spinach and cook for another 1-2 minutes until wilted. Transfer to plates and serve warmly.'
    ]
  },
  {
    id: 'b6',
    type: 'breakfast',
    title: 'Greek Yogurt Crunch Bowl',
    description: 'Thick, creamy Greek yogurt paired with almonds, a splash of raw honey, and juicy berries.',
    prepTime: 3,
    cookTime: 0,
    equipmentUsed: [],
    dietType: 'vegetarian',
    allergens: ['dairy', 'nuts'],
    cuisine: 'mediterranean',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_greek_yogurt', name: 'Greek Plain Yogurt', quantity: 150, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.008 },
      { id: 'ing_almonds', name: 'Slivered Almonds', quantity: 15, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.02 },
      { id: 'ing_berries', name: 'Fresh Berries', quantity: 30, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.025 },
      { id: 'ing_honey', name: 'Raw Honey', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.20 }
    ],
    instructions: [
      'Spoon Greek yogurt into a clean breakfast cereal bowl.',
      'Gently fold in slivered almonds for a wonderful, crunchy texture.',
      'Scatter fresh berries on top of the yogurt base.',
      'Drizzle lovely raw honey across the top and serve immediately.'
    ]
  },

  // --- LUNCHES ---
  {
    id: 'l1',
    type: 'lunch',
    title: 'Mediterranean Chickpea Salad',
    description: 'Refreshing cold salad combining canned chickpeas, crisp cucumbers, red onions, and rich olive oil.',
    prepTime: 7,
    cookTime: 0,
    equipmentUsed: [],
    dietType: 'vegan',
    allergens: [],
    cuisine: 'mediterranean',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_chickpeas', name: 'Canned Chickpeas (Drained)', quantity: 120, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.004 },
      { id: 'ing_cucumber', name: 'English Cucumber', quantity: 50, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.003 },
      { id: 'ing_cherry_tomatoes', name: 'Cherry Tomatoes', quantity: 50, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.008 },
      { id: 'ing_red_onion', name: 'Red Onion', quantity: 20, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.002 },
      { id: 'ing_olive_oil_pure', name: 'Extra Virgin Olive Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.12 },
      { id: 'ing_lemon_juice', name: 'Lemon Juice', quantity: 1, unit: 'tbsp', category: 'Produce', estimatedCostPerUnit: 0.05 }
    ],
    instructions: [
      'Drain and rinse the canned chickpeas thoroughly.',
      'Dice the cucumber, chop the cherry tomatoes, and finely mince the red onion.',
      'In a salad bowl, toss chickpeas with cucumber, tomatoes, and red onion.',
      'Drizzle with rich extra virgin olive oil and freshly squeezed lemon juice.',
      'Season with salt and pepper, stir thoroughly, and serve.'
    ]
  },
  {
    id: 'l2',
    type: 'lunch',
    title: 'Caprese Pesto Sandwich',
    description: 'Gourmet Italian sandwich layered with creamy fresh mozzarella, ripe red tomatoes, and savory pesto.',
    prepTime: 5,
    cookTime: 2,
    equipmentUsed: ['stove', 'air-fryer'],
    dietType: 'vegetarian',
    allergens: ['dairy', 'gluten', 'nuts'],
    cuisine: 'italian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_baguette', name: 'Ciabatta or Baguette Roll', quantity: 1, unit: 'pcs', category: 'Pantry/Dry', estimatedCostPerUnit: 0.85 },
      { id: 'ing_mozzarella', name: 'Fresh Mozzarella Cheese', quantity: 60, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.018 },
      { id: 'ing_tomato', name: 'Ripe Red Tomato Slice', quantity: 2, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 0.20 },
      { id: 'ing_pesto', name: 'Basil Pesto Sauce', quantity: 1.5, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.25 },
      { id: 'ing_spinach', name: 'Baby Spinach', quantity: 10, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.015 }
    ],
    instructions: [
      'Slice the sandwich baguette/roll in half horizontally.',
      'Spread the basil pesto sauce generously over the bottom half of the bread.',
      'Layer fresh mozzarella cheese slices, followed by ripe red tomato slices.',
      'Toss a few fresh baby spinach leaves on top of the tomatoes.',
      'Close the sandwich and toast in a pan or air-fryer for 2 minutes to melt the cheese slightly before serving.'
    ]
  },
  {
    id: 'l3',
    type: 'lunch',
    title: 'Quick Chicken Rice Bowl',
    description: 'Comforting, healthy bowl combining seasoned pan-seared chicken breast and jasmine rice.',
    prepTime: 8,
    cookTime: 12,
    equipmentUsed: ['stove', 'microwave'],
    dietType: 'none',
    allergens: [],
    cuisine: 'asian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_chicken', name: 'Diced Chicken Breast', quantity: 150, unit: 'g', category: 'Meat/Seafood', estimatedCostPerUnit: 0.009 },
      { id: 'ing_rice', name: 'Jasmine White Rice (Pre-cooked)', quantity: 100, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.003 },
      { id: 'ing_peas', name: 'Frozen Peas and Carrots', quantity: 50, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.004 },
      { id: 'ing_soy_sauce', name: 'Soy Sauce', quantity: 1.5, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_oil', name: 'Cooking Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.08 }
    ],
    instructions: [
      'Heat oil in a non-stick pan over medium-high heat.',
      'Lay diced chicken breast in the heated pan, season with salt and pepper, and stir-fry for 7-8 minutes until cooked through.',
      'Microwave your pre-cooked rice for 1 minute until soft and warm.',
      'Add frozen peas and carrots directly to the pan with chicken and sauté for 2-3 minutes.',
      'Arrange rice in a bowl, top with the chicken and vegetable mixture, and drizzle with soy sauce. Mix and serve.'
    ]
  },
  {
    id: 'l4',
    type: 'lunch',
    title: 'Tofu Veggies and Rice Stir Fry',
    description: 'Clean stir-fried veggies and golden tofu cubes served with savory soy sauce over white rice.',
    prepTime: 6,
    cookTime: 10,
    equipmentUsed: ['stove'],
    dietType: 'vegan',
    allergens: ['soy'],
    cuisine: 'asian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_tofu', name: 'Firm Tofu', quantity: 120, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.006 },
      { id: 'ing_rice', name: 'Jasmine White Rice (Pre-cooked)', quantity: 100, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.003 },
      { id: 'ing_broccoli', name: 'Broccoli Florets', quantity: 60, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.006 },
      { id: 'ing_carrot', name: 'Sliced Carrot', quantity: 30, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.003 },
      { id: 'ing_soy_sauce', name: 'Soy Sauce', quantity: 1.5, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_oil', name: 'Cooking Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.08 }
    ],
    instructions: [
      'Cut tofu into bite-sized cubes and press them dry with kitchen towels.',
      'Heat cooking oil in a large skillet. Fry the tofu cubes for 5 minutes until crispy on all sides, then remove them and set aside.',
      'Toss broccoli florets and sliced carrot into the same skillet with a tiny splash of water. Cover and steam for 3 minutes.',
      'Add tofu cubes back to the pan, drizzle soy sauce, and cook for 2 minutes to blend flavors.',
      'Serve the veggies and crispy tofu hot over heated rice.'
    ]
  },
  {
    id: 'l5',
    type: 'lunch',
    title: 'Keto Tuna Lettuce Boats',
    description: 'Savory tuna salad with olive oil and diced celery packed into refreshing, crispy romaine lettuce boats.',
    prepTime: 5,
    cookTime: 0,
    equipmentUsed: [],
    dietType: 'keto',
    allergens: ['seafood'],
    cuisine: 'american',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_tuna', name: 'Canned White Tuna (in Olive Oil)', quantity: 1, unit: 'can', category: 'Pantry/Dry', estimatedCostPerUnit: 1.50 },
      { id: 'ing_celery', name: 'Minced Celery', quantity: 20, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.008 },
      { id: 'ing_mayo', name: 'Real Mayonnaise', quantity: 1.5, unit: 'tbsp', category: 'Dairy/Cold', estimatedCostPerUnit: 0.15 },
      { id: 'ing_lettuce', name: 'Large Romaine Lettuce Leaves', quantity: 3, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 0.10 },
      { id: 'ing_lemon', name: 'Lemon Wedge', quantity: 1, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 0.05 }
    ],
    instructions: [
      'Open the canned white tuna and drain loosely (or use the olive oil from the can for extra flavor).',
      'In a small bowl, combine drained tuna with minced celery and mayonnaise. Mix with a fork until flaked and uniform.',
      'Squeeze the lemon wedge over the tuna salad, then stir.',
      'Wash romaine lettuce leaves and pat dry.',
      'Spoon the tuna mixture evenly into the center of each romaine leaf shell. Top with black pepper and serve.'
    ]
  },
  {
    id: 'l6',
    type: 'lunch',
    title: 'Classic Tomato Basil Pasta',
    description: 'Perfect spaghetti noodles tossed in a beautiful aromatic garlic tomato marinara sauce.',
    prepTime: 3,
    cookTime: 12,
    equipmentUsed: ['stove'],
    dietType: 'vegetarian',
    allergens: ['gluten'],
    cuisine: 'italian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_spaghetti', name: 'Spaghetti Pasta', quantity: 80, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.003 },
      { id: 'ing_marinara', name: 'Tomato Marinara Sauce', quantity: 120, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.005 },
      { id: 'ing_garlic', name: 'Minced Garlic', quantity: 2, unit: 'clove', category: 'Produce', estimatedCostPerUnit: 0.10 },
      { id: 'ing_olive_oil_pure', name: 'Olive Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_parmesan', name: 'Grated Parmesan Cheese', quantity: 10, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.025 }
    ],
    instructions: [
      'Boil water in a pot, add a pinch of salt, and cook spaghetti for 10 minutes until al dente. Drain, saving 1 tbsp of pasta water.',
      'In a saucepan, heat olive oil over medium-low heat.',
      'Add minced garlic and fry for 1 minute until beautifully fragrant.',
      'Pour in the rich marinara/tomato sauce and let bubble for 2-3 minutes.',
      'Toss spaghetti pasta and saved pasta water with the red sauce.',
      'Serve warm sprinkled with grated parmesan cheese.'
    ]
  },

  // --- DINNERS ---
  {
    id: 'd1',
    type: 'dinner',
    title: 'Garlic Butter Salmon with Asparagus',
    description: 'Gourmet baked salmon filet prepared with rich garlic butter, paired with fresh trimmed asparagus.',
    prepTime: 8,
    cookTime: 15,
    equipmentUsed: ['oven', 'stove'],
    dietType: 'none',
    allergens: ['seafood', 'dairy'],
    cuisine: 'mediterranean',
    isLeftoverOptimized: false,
    ingredients: [
      { id: 'ing_salmon', name: 'Fresh Salmon Filet', quantity: 150, unit: 'g', category: 'Meat/Seafood', estimatedCostPerUnit: 0.035 },
      { id: 'ing_asparagus', name: 'Fresh Asparagus Spears', quantity: 100, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.012 },
      { id: 'ing_butter', name: 'Salted Butter', quantity: 20, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.015 },
      { id: 'ing_garlic', name: 'Grated Garlic', quantity: 2, unit: 'clove', category: 'Produce', estimatedCostPerUnit: 0.10 },
      { id: 'ing_lemon', name: 'Fresh Lemon Slices', quantity: 2, unit: 'pcs', category: 'Produce', estimatedCostPerUnit: 0.10 }
    ],
    instructions: [
      'Preheat your oven to 400°F (200°C).',
      'Melt the salted butter and mix with fresh grated garlic and a pinch of salt.',
      'Wash asparagus spears and trim off the tough woody fibrous bases.',
      'Arrange the fresh salmon filet and asparagus on an ovenproof parchment-lined sheet pan.',
      'Brush the garlic-butter mixture generously over both salmon and asparagus spears.',
      'Lay fresh lemon slices directly on top of the salmon.',
      'Bake in preheated oven for 12-15 minutes until salmon flakes easily with a fork and asparagus is tender-crisp.'
    ]
  },
  {
    id: 'd2',
    type: 'dinner',
    title: 'Creamy Spinach Lentil Dahl',
    description: 'Thick, flavorful, yellow lentils infused with earthy Indian spices, simmered alongside fresh baby spinach.',
    prepTime: 5,
    cookTime: 20,
    equipmentUsed: ['stove'],
    dietType: 'vegan',
    allergens: [],
    cuisine: 'asian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_lentils', name: 'Yellow Split Lentils (Dried)', quantity: 70, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.003 },
      { id: 'ing_spinach', name: 'Baby Spinach', quantity: 40, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.015 },
      { id: 'ing_coconut_milk', name: 'Coconut Milk (Canned)', quantity: 100, unit: 'ml', category: 'Pantry/Dry', estimatedCostPerUnit: 0.005 },
      { id: 'ing_turmeric', name: 'Turmeric & Cumin Powder', quantity: 0.5, unit: 'tsp', category: 'Spices/Baking', estimatedCostPerUnit: 0.05 },
      { id: 'ing_garlic', name: 'Minced Garlic', quantity: 1, unit: 'clove', category: 'Produce', estimatedCostPerUnit: 0.10 },
      { id: 'ing_vegetable_broth', name: 'Vegetable Broth', quantity: 150, unit: 'ml', category: 'Pantry/Dry', estimatedCostPerUnit: 0.005 }
    ],
    instructions: [
      'Rinse dried split lentils thoroughly in cold water.',
      'In a pot, combine rinsed lentils, minced garlic, vegetable broth, and spice powders (turmeric & cumin).',
      'Bring to boil, then cover and reduce heat to low. Let simmer for 15 minutes.',
      'Stir in creamy canned coconut milk and cook for another 3 minutes.',
      'Add fresh baby spinach and stir gently for 1-2 minutes until completely wilted and fully integrated. Season and serve.'
    ]
  },
  {
    id: 'd3',
    type: 'dinner',
    title: 'Sheet Pan Chicken Fajitas',
    description: 'Crisp bell peppers, sweet red onions, and strips of chicken breast tossed in Mexican spices and baked together.',
    prepTime: 10,
    cookTime: 18,
    equipmentUsed: ['oven', 'air-fryer'],
    dietType: 'none',
    allergens: [],
    cuisine: 'mexican',
    isLeftoverOptimized: false,
    ingredients: [
      { id: 'ing_chicken', name: 'Chicken Breast Strips', quantity: 150, unit: 'g', category: 'Meat/Seafood', estimatedCostPerUnit: 0.009 },
      { id: 'ing_bell_pepper', name: 'Bell Pepper (Slices)', quantity: 100, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.007 },
      { id: 'ing_onion', name: 'Yellow Onion Slices', quantity: 40, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.002 },
      { id: 'ing_fajita_spice', name: 'Fajita Seasoning (Chili/Cumin)', quantity: 1, unit: 'tsp', category: 'Spices/Baking', estimatedCostPerUnit: 0.10 },
      { id: 'ing_oil', name: 'Olive Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_tortillas', name: 'Flour Tortillas', quantity: 2, unit: 'pcs', category: 'Pantry/Dry', estimatedCostPerUnit: 0.20 }
    ],
    instructions: [
      'Preheat your oven to 400°F (200°C) or prepare your air-fryer.',
      'In a large bowl, mix chicken strips, sliced bell peppers, and yellow onion slices.',
      'Drizzle with olive oil and sprinkle with fajita seasoning. Toss until thoroughly coated.',
      'Spread the coated mixture evenly on a baking sheet container.',
      'Bake for 18 minutes (or air-fry for 12 minutes), stirring halfway, until the chicken is cooked through.',
      'Warm flour tortillas in a pan for 30 seconds and serve together.'
    ]
  },
  {
    id: 'd4',
    type: 'dinner',
    title: 'Vegetarian Black Bean Tacos',
    description: 'Crispy warm tortillas packed with seasoned black beans, sweet corn, and a sprinkle of cheddar cheese.',
    prepTime: 5,
    cookTime: 5,
    equipmentUsed: ['stove'],
    dietType: 'vegetarian',
    allergens: ['dairy', 'gluten'],
    cuisine: 'mexican',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_tortillas', name: 'Flour Tortillas', quantity: 2, unit: 'pcs', category: 'Pantry/Dry', estimatedCostPerUnit: 0.20 },
      { id: 'ing_black_beans', name: 'Canned Black Beans (Drained)', quantity: 120, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.004 },
      { id: 'ing_corn', name: 'Sweet Canned Corn', quantity: 40, unit: 'g', category: 'Pantry/Dry', estimatedCostPerUnit: 0.005 },
      { id: 'ing_cheese', name: 'Shredded Cheddar Cheese', quantity: 30, unit: 'g', category: 'Dairy/Cold', estimatedCostPerUnit: 0.015 },
      { id: 'ing_oil', name: 'Cooking Oil', quantity: 1, unit: 'tsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.02 }
    ],
    instructions: [
      'Heat oil in a skillet, add drained black beans and sweet canned corn.',
      'Season with salt, cumin, and a splash of water, cooking for 3-4 minutes over medium heat.',
      'Stir frequently, mashing a few beans with a spoon to make them creamy.',
      'Toast your tortillas in another skillet until warm and slightly toasted.',
      'Stuff the warm beans and corn mixture into the tortillas and top with shredded cheddar cheese.'
    ]
  },
  {
    id: 'd5',
    type: 'dinner',
    title: 'Asian Sesame Veggie Stir-Fry',
    description: 'Fresh broccoli, crisp bell peppers, and carrots stir-fried in a savory sesame ginger soy sauce.',
    prepTime: 8,
    cookTime: 8,
    equipmentUsed: ['stove'],
    dietType: 'vegan',
    allergens: ['soy', 'gluten'],
    cuisine: 'asian',
    isLeftoverOptimized: true,
    ingredients: [
      { id: 'ing_broccoli', name: 'Broccoli Florets', quantity: 100, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.006 },
      { id: 'ing_bell_pepper', name: 'Bell Pepper (Slices)', quantity: 80, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.007 },
      { id: 'ing_carrot', name: 'Sliced Carrot', quantity: 50, unit: 'g', category: 'Produce', estimatedCostPerUnit: 0.003 },
      { id: 'ing_soy_sauce', name: 'Soy Sauce', quantity: 2, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_sesame_oil', name: 'Sesame Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.18 },
      { id: 'ing_garlic', name: 'Minced Garlic', quantity: 1, unit: 'clove', category: 'Produce', estimatedCostPerUnit: 0.10 }
    ],
    instructions: [
      'Heat aromatic sesame oil in a wok or fry pan over high heat.',
      'Add minced garlic and stir-fry for 30 seconds.',
      'Add carrots and broccoli, stirring rapidly for 3 minutes.',
      'Add bell peppers and splash in the soy sauce.',
      'Stir-fry for another 4 minutes until veggies are tender but retain a nice crisp bite, then serve.'
    ]
  },
  {
    id: 'd6',
    type: 'dinner',
    title: 'Italian Herb Chicken Roast',
    description: 'Juicy roasted chicken breast rubbed with fragrant rosemary, thyme, garlic, and extra virgin olive oil.',
    prepTime: 5,
    cookTime: 18,
    equipmentUsed: ['oven', 'air-fryer'],
    dietType: 'keto',
    allergens: [],
    cuisine: 'italian',
    isLeftoverOptimized: false,
    ingredients: [
      { id: 'ing_chicken', name: 'Chicken Breast Filet', quantity: 180, unit: 'g', category: 'Meat/Seafood', estimatedCostPerUnit: 0.009 },
      { id: 'ing_olive_oil_pure', name: 'Olive Oil', quantity: 1, unit: 'tbsp', category: 'Pantry/Dry', estimatedCostPerUnit: 0.10 },
      { id: 'ing_herbs', name: 'Italian Herbs (Rosemary/Oregano/Thyme)', quantity: 1, unit: 'tsp', category: 'Spices/Baking', estimatedCostPerUnit: 0.08 },
      { id: 'ing_garlic', name: 'Minced Garlic', quantity: 1, unit: 'clove', category: 'Produce', estimatedCostPerUnit: 0.10 }
    ],
    instructions: [
      'Preheat your oven to 400°F (200°C) or set your air-fryer.',
      'Pat the chicken breast dry with a paper towel.',
      'In a small bowl, rub minced garlic, dried Italian herbs, olive oil, salt, and pepper into a paste.',
      'Massage the herb oil mixture all over the chicken breast filet.',
      'Roast in the oven for 18 minutes (or air-fry for 14 minutes) until the internal temperature is cook-safe and the top is golden. Let rest for 2 minutes and carve.'
    ]
  }
];

export const AVAILABLE_ALLERGIES = ['nuts', 'dairy', 'seafood', 'soy', 'eggs', 'gluten'];
export const AVAILABLE_DIETS = ['none', 'vegetarian', 'vegan', 'keto', 'gluten-free'];
export const AVAILABLE_CUISINES = ['all', 'italian', 'mexican', 'asian', 'american', 'mediterranean'];
export const AVAILABLE_EQUIPMENT = ['oven', 'stove', 'microwave', 'blender', 'air-fryer'];
