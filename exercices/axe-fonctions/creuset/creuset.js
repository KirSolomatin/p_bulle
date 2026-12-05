// @ts-check

import { averageFragments, sumFragments } from "../fragments-energie/fragments";

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 */
export function createFormula(name, ...ingredients) {
  // TODO
  const obj = {name: name, ingredients: ingredients, energy: sumFragments(...ingredients)};
  return obj;
}

/**
 * Répartit une énergie en parts égales.
 */
export function splitEnergy(energy, parts) {
  // TODO
}

/**
 * Analyse les ingrédients d'une formule.
 */
export function analyzeFormula(formula) {
  // TODO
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
