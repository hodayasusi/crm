import BaseService from "../BaseService";

/**
 * Service for managing system users (for agents)
 */
export default class SystemUsersService extends BaseService {
  /**
   * Get system users for an agent
   * @param {string|number} agentId - Agent ID
   * @returns {Promise<Object>} System users list
   */
  async getForAgent(agentId) {
    try {
      const response = await this.get(`/api/entity/system-users/${agentId}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching system users:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create system user
   * @param {Object} data - System user data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/system-users`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating system user:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update system user
   * @param {string|number} id - System user ID
   * @param {Object} data - System user data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/system-users/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating system user:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete system user
   * @param {string|number} id - System user ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteSystemUser(id) {
    try {
      await super.delete(`/api/entity/system-users/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting system user:", error);
      return { success: false, error: error.message };
    }
  }
}

