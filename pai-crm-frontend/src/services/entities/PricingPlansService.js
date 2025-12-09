import BaseService from "../BaseService";

/**
 * Service for managing pricing plans (for agents)
 */
export default class PricingPlansService extends BaseService {
  /**
   * Get pricing plans for an agent
   * @param {string|number} agentId - Agent ID
   * @returns {Promise<Object>} Pricing plans list
   */
  async getForAgent(agentId) {
    try {
      const response = await this.get(`/api/entity/pricing-plans/${agentId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching pricing plans:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create pricing plan
   * @param {Object} data - Pricing plan data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/pricing-plans`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating pricing plan:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update pricing plan
   * @param {string|number} id - Pricing plan ID
   * @param {Object} data - Pricing plan data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/pricing-plans/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating pricing plan:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete pricing plan
   * @param {string|number} id - Pricing plan ID
   * @returns {Promise<Object>} Delete result
   */
  async deletePricingPlan(id) {
    try {
      await super.delete(`/api/entity/pricing-plans/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting pricing plan:", error);
      return { success: false, error: error.message };
    }
  }
}

