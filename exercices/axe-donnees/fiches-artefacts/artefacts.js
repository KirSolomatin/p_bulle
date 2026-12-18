// @ts-check

/**
 * Crée une fiche d'artefact.
 */
/**
 * 
 * @param {*} id 
 * @param {string} name 
 * @param {*} power 
 * @returns 
 */
export function createArtifact(id, name, power) {
  // TODO
  return {id: id, name: name, power: power}
}

/**
 * Construit le libellé d'un artefact.
 */
/**
 * 
 * @param {object} artifact 
 * @returns libellé d'un artefact
 */
export function artifactLabel(artifact) {
  // TODO
  let { id, name, power } = artifact;
  return `${name} (${power})`
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
/**
 * 
 * @param {object} artifact 
 * @param {number} bonus 
 * @returns {object} artefact avec une puissance augmentée
 */
export function upgradeArtifact(artifact, bonus) {
  // TODO
  let newArtifact = {...artifact};
  newArtifact.power += bonus;
  return newArtifact;
}

/**
 * Crée une copie archivée d'un artefact.
 */
export function archiveArtifact(artifact) {
  // TODO
  return {...artifact, archived: true};
}

/**
 * Convertit un artefact en chaîne JSON.
 */
/**
 * 
 * @param {object} artifact 
 * @returns 
 */
export function toJson(artifact) {
  // TODO
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
/**
 * 
 * @param {string} text 
 * @returns {object}
 */
export function fromJson(text) {
  // TODO
  return JSON.parse(text);
}
