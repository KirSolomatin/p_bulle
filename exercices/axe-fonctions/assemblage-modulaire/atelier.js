// @ts-check

import { calculateEnergy, multiplyEnergy } from "./energie";
import { formatResult } from "./messages";

// TODO : importer calculateEnergy et multiplyEnergy depuis energie.js
// TODO : importer formatResult depuis messages.js

/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 */
/**
 * 
 * @param {*} name nom
 * @param {number} base base
 * @param {number} bonus bonus
 * @returns {*} un message
 */
export function createSynthesis(name, base, bonus = 0) {
  // TODO
  return formatResult(name, calculateEnergy(base, bonus))
}

/**
 * Crée une synthèse avec une énergie multipliée.
 */
/**
 * 
 * @param {*} name nom
 * @param {*} base base
 * @param {*} factor factor
 * @returns un message
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  // TODO
  return formatResult(name, multiplyEnergy(base, factor));
}
