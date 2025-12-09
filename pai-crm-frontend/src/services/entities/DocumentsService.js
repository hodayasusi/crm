import BaseService from "../BaseService";

/**
 * Service for managing documents
 */
export default class DocumentsService extends BaseService {
  /**
   * Get documents for an entity
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Documents list
   */
  async getForEntity(entityId, entityType) {
    try {
      const response = await this.get(`/api/entity/documents/${entityId}?entityType=${entityType}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching documents:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create document
   * @param {Object} data - Document data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/entity/documents`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating document:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update document
   * @param {string|number} id - Document ID
   * @param {Object} data - Document data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/entity/documents/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating document:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete document
   * @param {string|number} id - Document ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteDocument(id) {
    try {
      await super.delete(`/api/entity/documents/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting document:", error);
      return { success: false, error: error.message };
    }
  }
}

