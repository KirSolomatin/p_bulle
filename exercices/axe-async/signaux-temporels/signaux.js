// @ts-check

/**
 * Exécute un callback après un délai.
 */
/**
 * 
 * @param {function} callback function à exécuter 
 * @param {number} delay un délai
 */
export function runLater(callback, delay) {
  // TODO
  setTimeout(() => {
    callback();
  }, delay)
}

/**
 * Transmet un message à un callback après un délai.
 */
/**
 * 
 * @param {string} message  
 * @param {number} delay 
 * @param {function} callback  
 */
export function sendSignal(message, delay, callback) {
  // TODO
  setTimeout(() => {
    callback(message);
  }, delay);
}

/**
 * Double une valeur puis la transmet à un callback après un délai.
 */
/**
 * 
 * @param {number} value 
 * @param {number} delay 
 * @param {function} callback 
 */
export function doubleLater(value, delay, callback) {
  // TODO
  setTimeout(() => {
    callback(value*2);
  }, delay);
}

/**
 * Construit un statut puis le transmet après un délai.
 */
/**
 * 
 * @param {*} name 
 * @param {*} delay 
 * @param {*} callback 
 */
export function delayedStatus(name, delay, callback) {
  // TODO
  setTimeout(() => {
    callback(`${name} prêt`);
  }, delay);
}
