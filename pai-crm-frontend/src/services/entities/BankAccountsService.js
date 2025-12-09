import BaseService from "../BaseService";

/**
 * Service for managing bank accounts
 */
export default class BankAccountsService extends BaseService {
  /**
   * Get bank accounts for an entity
   * @param {string|number} entityId - Entity ID
   * @returns {Promise<Object>} Bank accounts list
   */
  async getForEntity(entityId) {
    try {
      const response = await this.get(`/api/entity/bank-accounts/${entityId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching bank accounts:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create bank account
   * @param {Object} data - Bank account data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/bank-accounts`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating bank account:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update bank account
   * @param {string|number} id - Bank account ID
   * @param {Object} data - Bank account data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/bank-accounts/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating bank account:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete bank account
   * @param {string|number} id - Bank account ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteBankAccount(id) {
    try {
      await super.delete(`/api/entity/bank-accounts/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting bank account:", error);
      return { success: false, error: error.message };
    }
  }
}

