// @ts-check

// TODO : importer stabilizeEnergy depuis ../catalyseur/catalyseur.js
// TODO : importer formatResult depuis ../assemblage-modulaire/messages.js
import { formatResult } from "../assemblage-modulaire/messages.js";
import { stabilizeEnergy } from "../catalyseur/catalyseur.js";

/**
 * Calcule les ingrédients qui manquent pour réaliser une recette.
 */
/**
 * 
 * @param {*} stock ingrédients dispobibls 
 * @param {*} recipe ingrédients nécessaires 
 * @returns {object} ingrédients manquants 
 */
export function missingIngredients(stock, recipe) {
  // TODO
  let missing = {};
  for (let key in recipe.needs) {
    if (!(key in stock)) missing[key] = recipe.needs[key];
    if (stock[key] < recipe.needs[key]) { 
      missing[key] = recipe.needs[key] - stock[key];
    }
  }
  return missing;
}

/**
 * Indique si une recette peut être réalisée avec le stock.
 */
/**
 * 
 * @param {*} stock ingrédients dispobibls 
 * @param {*} recipe ingrédients nécessaires 
 * @returns {boolean} true si rien ne manquent 
 */
export function canCraft(stock, recipe) {
  // TODO
  return Object.keys(missingIngredients(stock, recipe)).length === 0 ? true : false;
}

/**
 * Réalise une recette : consomme le stock et retourne le produit obtenu.
 */
/**
 * 
 * @param {*} stock ingrédients dispobibls 
 * @param {*} recipe  ingrédients nécessaires 
 * @param {*} factor 
 * @returns {object} un nouvel objet produit `{ name, energy }`
 */
export function craft(stock, recipe, factor = 1) {
  // TODO
  if (!canCraft(stock, recipe)) throw new Error("Ingrédients manquants pour Élixir");
  for (let key in recipe.needs) {
    stock[key] -= recipe.needs[key];
  }
  return {name : recipe.name, energy: stabilizeEnergy(recipe.energy, factor)}
}

/**
 * Calcule le stock restant après une recette, sans modifier le stock reçu.
 */
/**
 * 
 * @param {*} stock ingrédients dispobibls 
 * @param {*} recipe ingrédients nécessaires 
 * @returns {*} le stock restant après une recette
 */
export function previewStock(stock, recipe) {
  // TODO
  try {
    const stockCopy = {};
    for (let key in stock) {
      stockCopy[key] = stock[key];
    }
    craft(stockCopy, recipe);
    return stockCopy;
  } catch {
    return null;
  }
}

/**
 * Réalise une recette plusieurs fois, tant que le stock le permet.La fonction réalise la recette jusqu'à `quantity` fois, **en s'arrêtant dès que le stock ne suffit plus**. Le stock est modifié.

Elle retourne un objet bilan :

| Propriété     | Contenu                                                                 |
|---------------|-------------------------------------------------------------------------|
| `crafted`     | nombre de recettes réellement réalisées                                 |
| `totalEnergy` | somme de l'énergie des produits obtenus                                 |
| `missing`     | ce qui manque **après** la production pour en réaliser une de plus      |

```javascript
const stock = { cristal: 5, soufre: 4 }

craftBatch(stock, elixir, 10)
// => { crafted: 2, totalEnergy: 80, missing: { cristal: 1 } }
// stock vaut maintenant { cristal: 1, soufre: 2 }
```

Réutilisez `canCraft`, `craft` et `missingIngredients`. Aucune erreur ne doit être lancée.
 */
export function craftBatch(stock, recipe, quantity) {
  // TODO
  let craftedProducts = 0;
  while(canCraft(stock, recipe) && craftedProducts < quantity) {
    craft(stock, recipe);
    craftedProducts++;
  }
  let energy = craftedProducts * recipe.energy;
  return {crafted: craftedProducts, totalEnergy: energy, missing: missingIngredients(stock, recipe)}
}

/**
 * Construit le rapport d'une production.
 */
export function batchReport(recipe, batch) {
  // TODO
}
