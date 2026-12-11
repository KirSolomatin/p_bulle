// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 */
/**
 * 
 * @param {function} loader 
 * @returns {Promise<*>} la valeur de fonction loader
 */
export async function loadFragment(loader) {
  // TODO
  return await loader();
}

/**
 * Charge un fragment et construit son message de statut.
 */
/**
 * 
 * @param {function} loader 
 * @returns {Promise<*>}
 */
export async function fragmentStatus(loader) {
  // TODO
  return `Fragment reçu : ${await loader()}`
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 */
/**
 * 
 * @param {function} loader 
 * @returns {Promise<*>}
 */
export async function safeLoad(loader) {
  // TODO
  try {
   return await loader(); 
  } catch {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 */
/**
 * 
 * @param {*} firstLoader premier fragment
 * @param {*} secondLoader second fragment
 * @returns 
 */
export async function loadSequence(firstLoader, secondLoader) {
  // TODO
  return [await firstLoader(), await secondLoader()]
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 */
/**
 * 
 * @param {*} loader 
 * @returns 
 */
export async function openPortal(loader) {
  // TODO
  try {
    return await loader() ? "Portail ouvert" : "Portail fermé";
  } catch {
    return "Erreur temporelle";
  }
}
