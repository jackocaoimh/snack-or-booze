import axios from "axios";
import slugify from "slugify";

const BASE_API_URL = "http://localhost:5000";

/**
 * API class for interacting with the Snack or Booze backend.
 * 
 * Uses json-server which provides RESTful endpoints for snacks and drinks.
 * All methods are static for easy access throughout the application.
 */
class SnackOrBoozeApi {
  /**
   * Fetches all snacks from the API.
   * @returns {Promise<Array>} Array of snack objects
   */
  static async getSnacks() {
    const result = await axios.get(`${BASE_API_URL}/snacks`);
    return result.data;
  }

  /**
   * Fetches all drinks from the API.
   * @returns {Promise<Array>} Array of drink objects
   */
  static async getDrinks() {
    const result = await axios.get(`${BASE_API_URL}/drinks`);
    return result.data;
  }

  /**
   * Adds a new item (snack or drink) to the API.
   * Automatically generates an ID using slugify based on the item name.
   * 
   * @param {string} type - Either "snacks" or "drinks"
   * @param {Object} itemData - Object containing name, description, recipe, and serve
   * @returns {Promise<Object>} The created item with generated ID
   */
  static async addItem(type, itemData) {
    const { name, description, recipe, serve } = itemData;
    
    // Generate ID from name using slugify
    const id = slugify(name, { lower: true, strict: true });
    
    const newItem = {
      id,
      name,
      description,
      recipe,
      serve
    };

    const result = await axios.post(`${BASE_API_URL}/${type}`, newItem);
    return result.data;
  }
}

export default SnackOrBoozeApi;
