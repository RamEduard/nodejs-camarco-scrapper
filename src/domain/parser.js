/**
 * Parses the CAMARCO index data from HTML content.
 * 
 * Logic:
 * - Construcción: value after 'alcanzando los'
 * - Materiales: value after 'se ubicó en'
 * - Mano de Obra: value after 'alcanzó los'
 * 
 * Converts '18.776,5' -> 18776.5
 */
export class CamarcoParser {
  /**
   * @param {string} content HTML rendered content from WP API
   * @returns {{construccion: number, materiales: number, manoDeObra: number}}
   */
  static parse(content) {
    // Strip HTML tags and normalize spaces
    const cleanContent = content
      .replace(/<[^>]*>?/gm, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ');
    
    // The relevant data is usually in a section starting with "DATOS DEL MES DE"
    const relevantPart = cleanContent.split(/datos del mes de/i)[1] || cleanContent;

    const construccionMatch = relevantPart.match(/construcción.*? ([\d.,]+)\s*%/i);
    const materialesMatch = relevantPart.match(/materiales.*? ([\d.,]+)\s*%/i);
    const manoDeObraMatch = relevantPart.match(/mano de obra.*? ([\d.,]+)\s*%/i);

    const construccionValMatch = relevantPart.match(/construcción.*?alcanzando los ([\d.,]+)/i);
    const materialesValMatch = relevantPart.match(/materiales.*?se ubicó en ([\d.,]+)/i);
    const manoDeObraValMatch = relevantPart.match(/mano de obra.*?alcanzó los ([\d.,]+)/i);

    return {
      construccion: {
        valor: this._formatNumber(construccionValMatch?.[1]),
        variacion: this._formatNumber(construccionMatch?.[1])
      },
      materiales: {
        valor: this._formatNumber(materialesValMatch?.[1]),
        variacion: this._formatNumber(materialesMatch?.[1])
      },
      manoDeObra: {
        valor: this._formatNumber(manoDeObraValMatch?.[1]),
        variacion: this._formatNumber(manoDeObraMatch?.[1])
      }
    };
  }

  /**
   * Converts Argentina number format (e.g., '18.776,5') to JS float.
   * @param {string|undefined} value 
   * @returns {number|null}
   */
  static _formatNumber(value) {
    if (!value) return null;
    // Remove dots (thousands) and replace comma with dot (decimal)
    const normalized = value.replace(/\./g, '').replace(',', '.');
    return parseFloat(normalized);
  }
}
