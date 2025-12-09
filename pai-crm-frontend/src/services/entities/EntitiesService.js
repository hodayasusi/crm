import BaseService from "../BaseService";
import { toCrmDate } from "@/lib/utils";

/**
 * Service for managing entities (customers and agents)
 */
class EntitiesService extends BaseService {
  /**
   * Search entities by any parameters
   * @param {Object} searchParams - Search parameters
   * @returns {Promise<Object>} Search results
   */
  async getEntitiesByAny(searchParams) {
    const queryString = this.buildQueryParams(searchParams);

    if (!queryString) {
      return { success: false, message: "No search parameters provided" };
    }

    try {
      const response = await this.get(`/api/entities/search?${queryString}`);
      return this.handleResponse(response);
    } catch (error) {
      console.error("Error searching entities:", error);
      return { success: false, message: error.message || "Search failed" };
    }
  }

  /**
   * Get entity details by ID
   * @param {string|number} id - Entity ID
   * @returns {Promise<Object>} Entity details
   */
  async getEntityDetails(id) {
    if (!id) return { success: false, message: "Entity ID is required" };

    try {
      const response = await this.get(`/api/entities/${id}`);
      return this.handleResponse(response);
    } catch (error) {
      console.error("Error fetching entity details:", error);
      return { success: false, message: error.message || "Failed to fetch entity" };
    }
  }

  /**
   * Update entity
   * @param {string} entityType - Entity type
   * @param {string|number} id - Entity ID
   * @param {Object} data - Entity data
   * @returns {Promise<Object>} Update result
   */
  async updateEntity(entityType, id, data) {
    try {
      // Convert date fields
      const dateFields = [
        "birth_date",
        "ID_issue_date",
        "ID_exp_date",
        "open_date",
        "close_date",
        "date_modified",
      ];
      const payload = { ...data };

      for (const field of dateFields) {
        if (payload[field]) {
          payload[field] = toCrmDate(payload[field]);
        }
      }

      const response = await this.put(`/api/entities/${id}`, payload);
      return { success: true, result: response };
    } catch (error) {
      console.error("updateEntity error:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Create new entity
   * @param {Object} data - Entity data
   * @returns {Promise<Object>} Create result
   */
  async createEntity(data) {
    try {
      // Convert date fields
      const dateFields = [
        "birth_date",
        "ID_issue_date",
        "ID_exp_date",
        "open_date",
        "close_date",
      ];
      const payload = { ...data };

      for (const field of dateFields) {
        if (payload[field]) {
          payload[field] = toCrmDate(payload[field]);
        }
      }

      const response = await this.post(`/api/entities`, payload);
      return { success: true, result: response };
    } catch (error) {
      console.error("createEntity error:", error);
      return { success: false, error: error.message };
    }
  }
}
export const EntitiesService = new EntitiesService();
