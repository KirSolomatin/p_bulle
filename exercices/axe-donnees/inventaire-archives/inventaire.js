// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 */
/**
 * 
 * @param {Array<string>} inventory   
 * @param {string} artifact artefact à ajouter
 * @returns 
 */
export function addArtifact(inventory, artifact) {
  // TODO
  inventory.push(artifact);
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
/**
 * 
 * @param {Array<*>} inventory 
 * @returns {string} artefact retiré 
 */
export function removeLastArtifact(inventory) {
  // TODO
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 */
/**
 * 
 * @param {Array<*>} inventory 
 * @param {*} index index d'artefact à remplacer
 * @param {*} artifact 
 * @returns {Array<*>} inventory  modifié 
 */
export function replaceArtifact(inventory, index, artifact) {
  // TODO
  inventory.splice(index, 1, artifact)
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 */
/**
 * 
 * @param {Array<*>} inventory 
 * @param {string} name nom d'artefact que on cherche
 * @returns {string} artefact 
 */
export function findArtifact(inventory, name) {
  // TODO
  return inventory.find((element) => element === name);
}

/**
 * Normalise le nom d'un artefact.
 */
/**
 * 
 * @param {string} name 
 * @returns {string} nom normalisé
 */
export function normalizeArtifactName(name) {
  // TODO
  return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
/**
 * 
 * @param {string} code  
 * @returns {boolean} Indique si un code commence par le préfixe des Archives
 */
export function isArchiveCode(code) {
  // TODO
  return code.startsWith("ARC-");
}
