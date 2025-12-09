import BaseService from "../BaseService";

/**
 * Service for managing call logs
 */
export default class CallLogsService extends BaseService {
  /**
   * Get call logs for an entity
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Call logs list
   */
  async getForEntity(entityId, entityType) {
    try {
      const response = await this.get(`/api/entity/call-logs/${entityId}?entityType=${entityType}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching call logs:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create call log
   * @param {Object} data - Call log data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/call-logs`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating call log:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update call log
   * @param {string|number} id - Call log ID
   * @param {Object} data - Call log data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/call-logs/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating call log:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete call log
   * @param {string|number} id - Call log ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteCallLog(id) {
    try {
      await super.delete(`/api/entity/call-logs/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting call log:", error);
      return { success: false, error: error.message };
    }
  }
}

