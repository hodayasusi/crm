import BaseService from "../BaseService";

/**
 * Service for managing groups
 */
export default class GroupsService extends BaseService {
  /**
   * Get all groups
   * @returns {Promise<Object>} Groups list
   */
  async getAll() {
    try {
      const response = await this.get(`/api/groups`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching groups:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Get groups for an entity
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Groups list
   */
  async getForEntity(entityId, entityType) {
    try {
      const response = await this.get(`/api/entity/groups/${entityId}?entityType=${entityType}`);
      return { success: true, results: response.result || [] };
    } catch (error) {
      console.error("Error fetching entity groups:", error);
      return { success: false, results: [] };
    }
  }

  /**
   * Create group
   * @param {Object} data - Group data
   * @returns {Promise<Object>} Create result
   */
  async create(data) {
    try {
      const response = await this.post(`/api/groups`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error creating group:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Update group
   * @param {string|number} id - Group ID
   * @param {Object} data - Group data
   * @returns {Promise<Object>} Update result
   */
  async update(id, data) {
    try {
      const response = await this.put(`/api/groups/${id}`, { data });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error updating group:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete group
   * @param {string|number} id - Group ID
   * @returns {Promise<Object>} Delete result
   */
  async deleteGroup(id) {
    try {
      await super.delete(`/api/groups/${id}`);
      return { success: true };
    } catch (error) {
      console.error("Error deleting group:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Add entity to group
   * @param {string|number} groupId - Group ID
   * @param {string|number} entityId - Entity ID
   * @param {string} entityType - Entity type
   * @returns {Promise<Object>} Add result
   */
  async addEntityToGroup(groupId, entityId, entityType) {
    try {
      const response = await this.post(`/api/groups/${groupId}/members`, {
        entity_id: entityId,
        entity_type: entityType,
      });
      return { success: true, result: response };
    } catch (error) {
      console.error("Error adding entity to group:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Remove entity from group
   * @param {string|number} membershipId - Membership ID
   * @returns {Promise<Object>} Remove result
   */
  async removeEntityFromGroup(membershipId) {
    try {
      await super.delete(`/api/groups/members/${membershipId}`);
      return { success: true };
    } catch (error) {
      console.error("Error removing entity from group:", error);
      return { success: false, error: error.message };
    }
  }
}

