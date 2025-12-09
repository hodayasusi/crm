import BaseService from "../BaseService";

/**
 * Service for managing wallets
 */
export default class WalletsService extends BaseService {
  /**
   * Get wallets for an entity
   * @param {string|number} entityId - Entity ID
   * @returns {Promise<Object>} Wallets list
   */
  async getForEntity(entityId) {
    try {
      const response = await this.get(`/api/entity/wallets/${entityId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching wallets:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create wallet
   * @param {Object} walletData - Wallet data
   * @returns {Promise<Object>} Create result
   */
  async create(walletData) {
    try {
      const response = await this.post(`/api/wallets`, { data: walletData });
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error creating wallet:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update wallet
   * @param {string|number} id - Wallet ID
   * @param {Object} data - Wallet data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/wallets/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating wallet:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete wallet
   * @param {string|number} id - Wallet ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteWallet(id) {
    try {
      await super.delete(`/api/wallets/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting wallet:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get wallet transactions
   * @param {string|number} entityId - Entity ID
   * @param {string|number} walletId - Wallet ID
   * @returns {Promise<Object>} Transactions list
   */
  async getTransactions(entityId, walletId) {
    try {
      const response = await this.get(`/api/wallets/${entityId}/${walletId}/transactions`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching wallet transactions:", error);
      return { success: false, results: [] };
    }
  }
}

