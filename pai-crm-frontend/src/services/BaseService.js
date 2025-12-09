import { API_URL } from "@/lib/config";

/**
 * Base service class with common API functionality
 * All domain services should extend this class
 */
export default class BaseService {
  constructor() {
    this.apiUrl = API_URL;
  }

  /**
   * Build query string from parameters object
   * @param {Object} paramsObj - Parameters object
   * @returns {string} Query string
   */
  buildQueryParams(paramsObj) {
    const params = new URLSearchParams();
    Object.entries(paramsObj).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.append(key, value);
      }
    });
    return params.toString();
  }

  /**
   * Make a GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Fetch options
   * @returns {Promise<Response>}
   */
  async get(endpoint, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "include",
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Make a POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body data
   * @param {Object} options - Fetch options
   * @returns {Promise<Response>}
   */
  async post(endpoint, data, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "include",
      body: JSON.stringify(data),
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Make a PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body data
   * @param {Object} options - Fetch options
   * @returns {Promise<Response>}
   */
  async put(endpoint, data, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "include",
      body: JSON.stringify(data),
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Make a DELETE request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Fetch options
   * @returns {Promise<Response>}
   */
  async delete(endpoint, options = {}) {
    const url = `${this.apiUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      credentials: "include",
      ...options,
    });

    if (!response.ok) {
      const error = await response.text().catch(() => "");
      throw new Error(error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Handle API response and extract result
   * @param {Object} response - API response
   * @returns {Object} Standardized response
   */
  handleResponse(response) {
    if (response.Error?.iErrorCode && response.Error.iErrorCode !== 0) {
      return {
        success: false,
        message: response.Error.nvErrorMessage || "An error occurred",
      };
    }

    return {
      success: true,
      result: response.result,
      results: response.results || response.result,
    };
  }
}

