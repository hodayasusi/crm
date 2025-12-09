import BaseService from "../BaseService";

/**
 * Service for managing preferences
 */
export default class PreferencesService extends BaseService {
  /**
   * Get preferences for an entity
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Preferences list
   */
  async getForEntity(entityId, entityType) {
    try {
      const response = await this.get(`/api/entity/preferences/${entityId}?entityType=${entityType}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching preferences:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create preference
   * @param {Object} data - Preference data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/preferences`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating preference:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update preference
   * @param {string|number} id - Preference ID
   * @param {Object} data - Preference data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/preferences/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating preference:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete preference
   * @param {string|number} id - Preference ID
   * @returns {Promise<Object>} Delete result
   */
  async deletePreference(id) {
    try {
      await super.delete(`/api/entity/preferences/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting preference:", error);
      return { success: false, error: error.message };
    }
  }
}

