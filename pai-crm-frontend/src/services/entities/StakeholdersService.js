import BaseService from "../BaseService";

/**
 * Service for managing stakeholders (for agents)
 */
export default class StakeholdersService extends BaseService {
  /**
   * Get stakeholders for an agent
   * @param {string|number} agentId - Agent ID
   * @returns {Promise<Object>} Stakeholders list
   */
  async getForAgent(agentId) {
    try {
      const response = await this.get(`/api/entity/stakeholders/${agentId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching stakeholders:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create stakeholder
   * @param {Object} data - Stakeholder data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/stakeholders`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating stakeholder:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update stakeholder
   * @param {string|number} id - Stakeholder ID
   * @param {Object} data - Stakeholder data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/stakeholders/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating stakeholder:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete stakeholder
   * @param {string|number} id - Stakeholder ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteStakeholder(id) {
    try {
      await super.delete(`/api/entity/stakeholders/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting stakeholder:", error);
      return { success: false, error: error.message };
    }
  }
}

