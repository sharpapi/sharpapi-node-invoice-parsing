const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for parsing invoices from uploaded files using SharpAPI.com
 */
class SharpApiInvoiceParsingService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiInvoiceParsingService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Parses an invoice file and extracts structured data including
   * invoice number, dates, line items, totals, and party details.
   *
   * Supported formats: DOC, DOCX, PDF, JPG, JPEG, PNG, TIFF, TIF
   *
   * @param {string} filePath - The path to the invoice file
   * @param {string|null} [language=null] - The language of the invoice (default: English)
   * @returns {Promise<string>} - The status URL for polling results
   */
  async parseInvoice(filePath, language = null) {
    const data = {};
    if (language) {
      data.language = language;
    }
    const response = await this.makeRequest('POST', '/finance/parse_invoice', data, filePath);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiInvoiceParsingService };
