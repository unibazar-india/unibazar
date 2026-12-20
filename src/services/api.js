import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000'; // Your backend URL

export const api = {
  // Auth
  getAccessToken: (credentials) => axios.post(`${API_BASE_URL}/api/auth/token`, credentials),
  
  // Listings
  searchCatalog: (params) => axios.get(`${API_BASE_URL}/api/catalog/search`, { params }),
  searchProductTypes: (params) => axios.get(`${API_BASE_URL}/api/product-types`, { params }),
  getProductTypeDefinition: (productType, params) => 
    axios.get(`${API_BASE_URL}/api/product-types/${productType}/definition`, { params }),
  validateListing: (sellerId, sku, data, params) => 
    axios.put(`${API_BASE_URL}/api/listings/${sellerId}/${sku}/validate`, data, { params }),
  submitListing: (sellerId, sku, data, params) => 
    axios.put(`${API_BASE_URL}/api/listings/${sellerId}/${sku}`, data, { params }),
  getListingStatus: (sellerId, sku, params) => 
    axios.get(`${API_BASE_URL}/api/listings/${sellerId}/${sku}`, { params }),
  
  // Bulk operations
  createFeedDocument: (data) => axios.post(`${API_BASE_URL}/api/feeds/documents`, data),
  createFeed: (data) => axios.post(`${API_BASE_URL}/api/feeds`, data),
  getFeedStatus: (feedId) => axios.get(`${API_BASE_URL}/api/feeds/${feedId}`),
  getFeedResult: (feedDocumentId) => axios.get(`${API_BASE_URL}/api/feeds/documents/${feedDocumentId}`),
};


// Catalog & Product Types
export const searchCatalog = (query) =>
  axios.get(`${API_BASE_URL}/api/catalog/search`, { params: { q: query } });

// export const getProductTypes = () =>
//   axios.get(`${API_BASE_URL}/api/product-types`);
const apiUrl = process.env.NEXT_PUBLIC_API_URL; // e.g. http://localhost:4000

// export const getProductTypes = async ({
//   marketplaceId,
//   searchKeyword,
//   clientId,
//   clientSecret,
//   refreshToken,
//   token,
// }) => {
//   return axios.get(`${apiUrl}/api/product-types`, {
//     params: {
//       marketplaceIds: marketplaceId,
//       keywords: searchKeyword || "",
//       refreshToken,
//       clientId,
//       clientSecret,
//     },
//     headers: { token },
//     withCredentials: true,
//   });
// };


// export const getProductTypes = async ({
//   marketplaceId,
//   searchKeyword,
//   clientId,
//   clientSecret,
//   refreshToken
// }) => {
//   return axios.post(`${API_BASE_URL}/api/product-types`, {
//     marketplaceId,
//     searchKeyword,
//     clientId,
//     clientSecret,
//     refreshToken
//   });
// };


export const getProductTypes = async ({ marketplaceIds, keywords }) => {
  try {
    // Get Amazon credentials from environment
    const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
    const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;

    // Optionally from Redux/localStorage if needed
    const token = localStorage.getItem("jwtToken"); // For your API auth
    const state = JSON.parse(localStorage.getItem("reduxState") || "{}");
    const businessInformation = state?.user?.user?.user;
    const refreshToken = businessInformation?.amazon?.refreshToken;

    if (!refreshToken || !clientId || !clientSecret) {
      throw new Error("Missing Amazon API credentials or refresh token");
    }

    // Build API URL
    const apiUrl = `https://admin.naturalganic.com/api/product-types/`;

    // Send GET request
    const { data } = await axios.get(apiUrl, {
      params: {
        marketplaceIds,
        keywords,
        refreshToken,
        clientId,
        clientSecret
      },
      headers: {
        Authorization: `Bearer ${token}`, // Only if your API requires it
      },
    });

    return data;
  } catch (error) {
    console.error("Error fetching product types:", error);
    throw error.response?.data || error.message || "Failed to fetch product types";
  }
};



export const getProductTypeDefinition = (productType) =>
  axios.get(`${API_BASE_URL}/api/product-types/${productType}/definition`);

// Listings
export const updateListingTitle = (data) =>
  axios.post(`${API_BASE_URL}/api/listings/update-title`, data);

export const validateListing = (sellerId, sku, data) =>
  axios.put(`${API_BASE_URL}/api/listings/${sellerId}/${sku}/validate`, data);

export const submitListing = (sellerId, sku, data) =>
  axios.put(`${API_BASE_URL}/api/listings/${sellerId}/${sku}`, data);

export const getListingStatus = (sellerId, sku) =>
  axios.get(`${API_BASE_URL}/api/listings/${sellerId}/${sku}`);

// Restrictions
export const getRestrictions = () =>
  axios.get(`${API_BASE_URL}/api/restrictions`);

// Feeds
export const createFeedDocument = (data) =>
  axios.post(`${API_BASE_URL}/api/feeds/documents`, data);

export const createFeed = (data) =>
  axios.post(`${API_BASE_URL}/api/feeds`, data);

export const getFeedStatus = (feedId) =>
  axios.get(`${API_BASE_URL}/api/feeds/${feedId}`);

export const getFeedResult = (feedDocumentId) =>
  axios.get(`${API_BASE_URL}/api/feeds/documents/${feedDocumentId}`);
