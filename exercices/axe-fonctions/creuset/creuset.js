// @ts-check

import { averageFragments, sumFragments } from "../fragments-energie/fragments";

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
/**
 * 
 * @param {string} name nom
 * @param  {...any} ingredients ingredients
 * @returns {object} formule à partir d'un nom
 */
export function createFormula(name, ...ingredients) {
  // TODO
  return { name: name, ingredients: ingredients, energy: sumFragments(...ingredients) };
}

/**
 * Répartit une énergie en parts égales.
 * La fonction retourne un objet contenant :

- `share` : la part entière que reçoit chaque morceau ;
- `remainder` : l'énergie qui reste après la répartition.

```javascript
splitEnergy(100, 3)
// => { share: 33, remainder: 1 }
 */
/**
 * 
 * @param {number} energy 
 * @param {number} parts 
 * @returns 
 */
export function splitEnergy(energy, parts) {
  // TODO;
  return { share: Math.trunc(energy / parts), remainder: energy - (parts * Math.trunc(energy / parts)) };
}

/**
 * Analyse les ingrédients d'une formule.
 * Implémentez :

```javascript
analyzeFormula(formula)
```

La fonction reçoit un objet créé par `createFormula` et retourne un **nouvel** objet :

```javascript
analyzeFormula(createFormula('Nova', 10, 30, 5, 15))
// => { name: 'Nova', count: 4, min: 5, max: 30, average: 15 }
```

- `min` et `max` doivent être calculés avec une boucle `for...of` ;
- `average` doit être calculé avec `averageFragments(...)`.

Si la formule ne contient aucun ingrédient, `min`, `max` et `average` valent `null` :
 */
export function analyzeFormula(formula) {
  // TODO
  let min = null;
  let max = null;
  let average = null;
  if (formula.ingredients.length > 0) {
    average = averageFragments(...formula.ingredients);
    for (let ingredient of formula.ingredients) {
      if(ingredient > max) max = ingredient;

      if (min !== null) {
        ingredient < min ? min = ingredient : min = min;
      } else {
        min = ingredient;
      }
    }
  }

  const obj = { name: formula.name, count: formula.ingredients.length, min: min, max: max, average: average}
  return obj;
}

/**
 * Compare l'énergie de deux formules.
 */
export function compareFormulas(first, second) {
  // TODO
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
export function fuseFormulas(name, first, second) {
  // TODO
}
