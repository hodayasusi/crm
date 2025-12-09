import BaseService from "../BaseService";

/**
 * Service for managing PAI cards
 */
export default class CardsService extends BaseService {
  /**
   * Get cards for an entity
   * @param {string|number} entityId - Entity ID
   * @returns {Promise<Object>} Cards list
   */
  async getForEntity(entityId) {
    try {
      const response = await this.get(`/api/cards/${entityId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching cards:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Get card balance
   * @param {string|number} entityId - Entity ID
   * @param {string|number} cardId - Card ID
   * @returns {Promise<Object>} Card balance
   */
  async getBalance(entityId, cardId) {
    try {
      const response = await this.get(`/api/cards/${entityId}/${cardId}/balance`);
      return {
        balance: response.Result?.AvlBal || 0,
        balance_date: new Date().toISOString().split("T")[0],
      };
    } catch (error) {
      console.error("Error fetching card balance:", error);
      throw error;
    }
  }

  /**
   * Update card
   * @param {string|number} cardId - Card ID
   * @param {Object} cardData - Card data
   * @returns {Promise<Object>} Update result
   */
  async update(cardId, cardData) {
    try {
      const response = await this.post(`/api/cards/update`, {
        data: { ...cardData, id: cardId },
      });
      return { success: true, result: response.result };
    } catch (error) {
      console.error("Error updating card:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get card transactions
   * @param {string|number} cardId - Card ID
   * @returns {Promise<Object>} Transactions list
   */
  async getTransactions(cardId) {
    try {
      const response = await this.get(`/api/cards/${cardId}/transactions`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching card transactions:", error);
      return { success: false, results: [] };
    }
  }
}

