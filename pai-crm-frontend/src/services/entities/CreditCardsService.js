import BaseService from "../BaseService";

/**
 * Service for managing credit cards
 */
export default class CreditCardsService extends BaseService {
  /**
   * Get credit cards for an entity
   * @param {string|number} entityId - Entity ID
   * @returns {Promise<Object>} Credit cards list
   */
  async getForEntity(entityId) {
    try {
      const response = await this.get(`/api/credit-cards/${entityId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching credit cards:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create credit card
   * @param {string|number} entityId - Entity ID
   * @param {Object} creditCardData - Credit card data
   * @returns {Promise<Object>} Create result
   */
  async create(entityId, creditCardData) {
    try {
      const response = await this.post(`/api/credit-cards/${entityId}/create`, {
        data: creditCardData,
      });
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error creating credit card:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update credit card
   * @param {string|number} id - Credit card ID
   * @param {Object} data - Credit card data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/credit-cards/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating credit card:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete credit card
   * @param {string|number} id - Credit card ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteCreditCard(id) {
    try {
      await super.delete(`/api/credit-cards/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting credit card:", error);
      return { success: false, error: error.message };
    }
  }
}

