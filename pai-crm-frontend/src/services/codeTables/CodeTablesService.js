import BaseService from "../BaseService";

/**
 * Service for managing code tables
 */
class CodeTablesService extends BaseService {
  /**
   * Get code tables
   * @returns {Promise<Object>} Code tables formatted as options
   */
  async getCodeTables() {
    try {
      const response = await this.get(`/api/getCodeTables`);
      
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch code tables");
      }

      return this.formatCodeTablesOptions(response.codeTables);
    } catch (error) {
      console.error("Error fetching code tables:", error);
      return null;
    }
  }

  /**
   * Initialize cache
   * @returns {Promise<Object>} Cache data
   */
  async initializeCache() {
    try {
      const response = await this.get(`/api/initializeCache`);
      
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch cache");
      }

      return response.cache;
    } catch (error) {
      console.error("Error fetching cache:", error);
      return null;
    }
  }

  /**
   * Format code tables to options format
   * @param {Object} codeTables - Raw code tables from API
   * @returns {Object} Formatted options
   */
  formatCodeTablesOptions(codeTables) {
    if (!codeTables) return {};

    const mapOptions = (arr, filterIId2) =>
      arr
        .filter((item) => (filterIId2 ? item.iId2 === filterIId2 : true))
        .map((item) => ({
          value: item.iId.toString(),
          label: item.nvName,
          subkey: item.iId2 || "",
        }));

    const mapcountryOptions = (arr) =>
      arr.map((item) => ({
        value: item.nvId,
        label: item.nvName,
        subkey: item.iId2 || "",
      }));

    return {
      genderOptions: mapOptions(codeTables.lov_Entity_Gender || []),
      idTypeOptions: mapOptions(codeTables.lov_ID_Types || []),
      statusOptions: mapOptions(codeTables.lov_Entity_Statuses || [], 4),
      walletstatusOptions: mapOptions(codeTables.lov_Entity_Statuses || [], 2),
      walletsubentityTypeOptions: mapOptions(
        codeTables.lov_Entity_Sub_Types || [],
        10
      ),
      cardStatusOptions: mapOptions(codeTables.lov_Entity_Statuses || [], 5),
      customerTypeOptions: mapOptions(codeTables.lov_Entity_Class || []),
      entityTypeOptions: mapOptions(codeTables.lov_Entity_Types || []),
      subentityTypeOptions: mapOptions(codeTables.lov_Entity_Sub_Types || []),
      PositionTypeOptions: mapOptions(
        codeTables.lov_Entity_Position_types || []
      ),
      Communication_TypesOptions: mapOptions(
        codeTables.lov_Communication_Types || []
      ),
      CountryOptions: mapcountryOptions(codeTables.lov_Countries || []),
      CurrencyOptions: mapcountryOptions(codeTables.lov_Currencies || []),
      ProgramOptions: mapOptions(codeTables.vw_Price_Programs || []),
      creditCompanyOptions: mapOptions(codeTables.lov_Issuers || []),
    };
  }

  /**
   * Get filtered options by field key
   * @param {Array} options - Options array
   * @param {string} fieldKey - Field key to filter by
   * @returns {Array} Filtered options
   */
  getFilteredOptions(options = [], fieldKey) {
    if (!options.length) return [];

    switch (fieldKey) {
      case "card_type_id":
        return options.filter((o) => o.subtitle === 5);
      case "entity_sub_type_id":
        return options.filter((o) => o.subtitle === 4);
      default:
        return options;
    }
  }
}

const codeTablesService = new CodeTablesService();
export default codeTablesService;
export { codeTablesService };
