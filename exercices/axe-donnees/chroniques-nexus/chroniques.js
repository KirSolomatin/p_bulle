// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   */
  /**
   * 
   * @param {string} name 
   * @param {Date} date 
   * @param {number} importance 
   */
  constructor(name, date, importance) {
    // TODO
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   */
  isImportant() {
    // TODO
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  year() {
    // TODO
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 */
/**
 * 
 * @param {*} date1 
 * @param {*} date2 
 * @returns {number} intervalle entre deux dates
 */
export function daysBetween(date1, date2) {
  // TODO
  return Math.abs((date1 - date2)/1000/60/60/24);
}

/**
 * Recherche une découverte par son nom.
 */
/**
 * @param {Discovery[]} discoveries 
 * @param {*} name 
 * @returns {Discovery|undefined} discovery
 */
export function findDiscovery(discoveries, name) {
  let obj = discoveries.find(element => element.name === name);
  return obj;
}

/**
 * Construit un résumé d'une découverte.
 */
/**
 * 
 * @param {Discovery} discovery 
 * @returns {string} résumé d'une découverte
 */
export function discoverySummary(discovery) {
  // TODO
  return `${discovery.name} - ${discovery.year()}`;
}
