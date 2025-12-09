import BaseService from "../BaseService";

/**
 * Service for managing communications
 */
export default class CommunicationsService extends BaseService {
  /**
   * Get communications for an entity
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Communications list
   */
  async getForEntity(entityId, entityType) {
    try {
      const response = await this.get(`/api/entity/communications/${entityId}`);
      return { success: true, result: response };
    } catch (error) {
      console.error("Error fetching communications:", error);
      return { success: false, result: null };
    }
  }

  /**
   * Create communication
   * @param {string|number} entityId - Entity ID
   * @param {Object} data - Communication data
   * @param {string} type - Communication type
   * @returns {Promise<Object>} Create result
   */
  async create(entityId, data, type) {
    try {
      const payload = {
        type,
        data: {
          ...data,
          entity_id: entityId,
        },
      };

      const response = await this.post(`/api/communications`, payload);
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating communication:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update communication
   * @param {string|number} entityId - Entity ID
   * @param {Object} data - Communication data
   * @param {string} type - Communication type
   * @returns {Promise<Object>} Update result
   */
  async update(entityId, data, type) {
    try {
      const payload = {
        data,
        type,
        entity_id: entityId,
      };

      const response = await this.put(`/api/communications`, payload);
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating communication:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete communication
   * @param {string} type - Communication type
   * @param {string|number} idCommunication - Communication ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteCommunication(type, idCommunication) {
    if (!type || !idCommunication) {
      throw new Error("Invalid parameters");
    }

    try {
      await super.delete(`/api/communications/${type}/${idCommunication}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting communication:", error);
      throw error;
    }
  }
}

