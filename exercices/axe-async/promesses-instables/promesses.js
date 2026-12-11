// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 */
/**
 * 
 * @param {string} message 
 * @returns {Promise<string>}  une promesse immédiatement résolue avec un message
 */

export function createSignal(message) {
  // TODO
  return new Promise((resolve) => {
    resolve(message);
  });
}

/**
 * Retourne une valeur après un délai.
 */
/**
 * 
 * @param {*} value valeur
 * @param {*} delay délai
 * @returns {Promise<*>} une valeur après un délai
 */
export function delayValue(value, delay) {
  // TODO
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value)
    }, delay);
  });
}

/**
 * Vérifie un code temporel.
 */
/**
 * 
 * @param {string} code 
 * @returns {Promise<string>} si un code a été accepté retourne "Code accepté", si non retourne une erreur
 */
export function checkTemporalCode(code) {
  // TODO
  return new Promise((resolve, reject) => {
    code === "NYX" ? resolve("Code accepté") : reject(new Error("Code refusé"));
  });
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
/**
 * 
 * @param {*} message 
 * @returns {Promise<string>} retourne on message à partir d'un signal asynchrone
 */
export function prepareMessage(message) {
  // TODO
  return createSignal(message).then((value) => {
    return `Signal : ${value}`;
  });
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
/**
 * 
 * @param {*} code 
 * @returns {Promise<string>} Vérifie un code et transforme un rejet en message de refus
 */
export function safeTemporalCode(code) {
  // TODO
  return checkTemporalCode(code).catch(() => {
    return "Code refusé";
  });
}
