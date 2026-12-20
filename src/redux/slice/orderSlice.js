// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";
// import getConfig from "next/config";

// const { publicRuntimeConfig } = getConfig();
// const apiUrl = publicRuntimeConfig.API_BASE_URL;

// axios.defaults.withCredentials = true;

// // Thunk to fetch orders dynamically based on user-specific credentials
// export const fetchOrders = createAsyncThunk(
//   "orders/fetch",
//   async (credentials, { rejectWithValue }) => {
//     try {
//       const token = localStorage.getItem("jwtToken");
//       const { sellerId, marketplaceId, refreshToken,clientId,clientSecret } = credentials;

//       // Make a POST request to fetch orders dynamically
//       const response = await axios.post(
//         `${apiUrl}/api/productList/`,
//         { sellerId, marketplaceId, refreshToken,clientId,clientSecret },
//         {
//           headers: { token },
//           withCredentials: true,
//         }
//       );

//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || "Failed to fetch orders, please try again!"
//       );
//     }
//   }
// );

// // Orders Slice
// const ordersSlice = createSlice({
//   name: "orders",
//   initialState: {
//     orders: null,
//     isLoading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOrders.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchOrders.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.orders = action.payload;
//         state.error = null;
//       })
//       .addCase(fetchOrders.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default ordersSlice.reducer;



// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";
// import getConfig from "next/config";

// const { publicRuntimeConfig } = getConfig();
// const apiUrl = publicRuntimeConfig.API_BASE_URL;

// axios.defaults.withCredentials = true;

// export const fetchOrders = createAsyncThunk(
//   "orders/fetch",
//   async (_, { rejectWithValue, getState }) => {
//     try {
//       const token = localStorage.getItem("jwtToken");
//       const state = getState();
//       const businessInformation = state.user?.user?.user;

//       if (!businessInformation?.amazon) {
//         return rejectWithValue('Amazon business information is missing!');
//       }

//       const { sellerId, marketplace: marketplaceId, refreshToken, clientSecret, clientId } = businessInformation.amazon;

//       const response = await axios.post(
//         `${apiUrl}/api/productList/`,
//         { sellerId, marketplaceId, refreshToken, clientId, clientSecret },
//         {
//           headers: { token },
//           withCredentials: true,
//         }
//       );

//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || "Failed to fetch orders, please try again!"
//       );
//     }
//   }
// );

// const ordersSlice = createSlice({
//   name: "orders",
//   initialState: {
//     orders: null,
//     isLoading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOrders.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchOrders.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.orders = action.payload;
//         state.error = null;
//       })
//       .addCase(fetchOrders.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default ordersSlice.reducer;




// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";
// import getConfig from "next/config";

// const { publicRuntimeConfig } = getConfig();
// const apiUrl = publicRuntimeConfig.API_BASE_URL;

// axios.defaults.withCredentials = true;

// // Fetch Amazon Orders
// export const fetchAmazonOrders = createAsyncThunk(
//   "orders/fetchAmazon",
//   async (_, { rejectWithValue, getState }) => {
//     try {
//       const token = localStorage.getItem("jwtToken");
//       const state = getState();
//       const businessInformation = state.user?.user?.user;

//       if (!businessInformation?.amazon) {
//         return rejectWithValue("Amazon business information is missing!");
//       }

//       const { sellerId, marketplace: marketplaceId, refreshToken, clientSecret, clientId } = businessInformation.amazon;

//       const response = await axios.post(
//         `${apiUrl}/api/productList/orders`,
//         { sellerId, marketplaceId, refreshToken, clientId, clientSecret },
//         {
//           headers: { token },
//           withCredentials: true,
//         }
//       );

//       return { platform: "amazon", data: response.data };
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || "Failed to fetch Amazon orders, please try again!"
//       );
//     }
//   }
// );

// // Fetch Flipkart Orders
// export const fetchFlipkartOrders = createAsyncThunk(
//   "orders/fetchFlipkart",
//   async (_, { rejectWithValue, getState }) => {
//     try {
//       const token = localStorage.getItem("jwtToken");
//       const state = getState();
//       const businessInformation = state.user?.user?.user;

//       if (!businessInformation?.flipkart) {
//         return rejectWithValue("Flipkart business information is missing!");
//       }

//       const { appId, appSecret } = businessInformation.flipkart;

//       const response = await axios.post(
//         `${apiUrl}/api/flipkart/orders`,
//         { appId, appSecret },
//         {
//           headers: { token },
//           withCredentials: true,
//         }
//       );

//       return { platform: "flipkart", data: response.data };
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || "Failed to fetch Flipkart orders, please try again!"
//       );
//     }
//   }
// );

// const ordersSlice = createSlice({
//   name: "orders",
//   initialState: {
//     orders: {
//       amazon: null,
//       flipkart: null,
//     },
//     isLoading: {
//       amazon: false,
//       flipkart: false,
//     },
//     error: {
//       amazon: null,
//       flipkart: null,
//     },
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     // Amazon Orders
//     builder
//       .addCase(fetchAmazonOrders.pending, (state) => {
//         state.isLoading.amazon = true;
//         state.error.amazon = null;
//       })
//       .addCase(fetchAmazonOrders.fulfilled, (state, action) => {
//         state.isLoading.amazon = false;
//         state.orders.amazon = action.payload.data;
//         state.error.amazon = null;
//       })
//       .addCase(fetchAmazonOrders.rejected, (state, action) => {
//         state.isLoading.amazon = false;
//         state.error.amazon = action.payload;
//       });

//     // Flipkart Orders
//     builder
//       .addCase(fetchFlipkartOrders.pending, (state) => {
//         state.isLoading.flipkart = true;
//         state.error.flipkart = null;
//       })
//       .addCase(fetchFlipkartOrders.fulfilled, (state, action) => {
//         state.isLoading.flipkart = false;
//         state.orders.flipkart = action.payload.data;
//         state.error.flipkart = null;
//       })
//       .addCase(fetchFlipkartOrders.rejected, (state, action) => {
//         state.isLoading.flipkart = false;
//         state.error.flipkart = action.payload;
//       });
//   },
// });

// export default ordersSlice.reducer;


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();
const apiUrl = publicRuntimeConfig.API_BASE_URL;
axios.defaults.withCredentials = true;

// Fetch Amazon Orders
export const fetchAmazonOrders = createAsyncThunk(
  "orders/fetchAmazon",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("jwtToken");
      const state = getState();
      const businessInformation = state.user?.user?.user;
      if (!businessInformation?.amazon) {
        return rejectWithValue("Amazon business information is missing!");
      }
      const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
      const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
      const marketplaceId="A21TJRUUN4KGV"
      const { sellingPartnerId, refreshToken } =
        businessInformation.amazon;
      const response = await axios.post(
        `${apiUrl}/api/productList/orders`,
        { sellingPartnerId, marketplaceId, refreshToken, clientId, clientSecret },
        {
          headers: { token },
          withCredentials: true,
        }
      );
      // console.log(response.data)
      return { platform: "amazon", data: response.data.orders.payload.Orders }; // Extract Orders array
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch Amazon orders, please try again!"
      );
    }
  }
);

// Fetch Flipkart Orders
export const fetchFlipkartOrders = createAsyncThunk(
  "orders/fetchFlipkart",
  async (_, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("jwtToken");
      const state = getState();
      const businessInformation = state.user?.user?.user;
     
      if (!businessInformation?.flipkart) {
        return rejectWithValue("Flipkart business information is missing!");
      }
      const { appId, appSecret, accessToken } = businessInformation.flipkart;

      // Calculate fromDate as one month back and toDate as today
      const today = new Date();
      const oneMonthBack = new Date();
      oneMonthBack.setMonth(oneMonthBack.getMonth() - 1);

      // Format dates as YYYY-MM-DD
      const formattedFromDate = oneMonthBack.toISOString().split("T")[0];
      const formattedToDate = today.toISOString().split("T")[0];
      const response = await axios.post(
        `${apiUrl}/api/flipkart/order-management/getAllOrders`,
        {
          accessToken: accessToken,
          fromDate: formattedFromDate,
          toDate: formattedToDate,
          pageSize: 10,
        },
        {
          headers: { token },
          withCredentials: true,
        }
      );
      return { platform: "flipkart", data: response.data }; // Adjust based on Flipkart API response
      // console.log(response?.data,"response")
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch Flipkart orders, please try again!"
      );
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [], // Unified array of orders from all platforms
    isLoading: {
      amazon: false,
      flipkart: false,
    },
    error: {
      amazon: null,
      flipkart: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    // Amazon Orders
    builder
      .addCase(fetchAmazonOrders.pending, (state) => {
        state.isLoading.amazon = true;
        state.error.amazon = null;
      })
      .addCase(fetchAmazonOrders.fulfilled, (state, action) => {
        state.isLoading.amazon = false;
        state.orders = [
          ...state.orders.filter((order) => order.platform !== "amazon"), // Remove old Amazon orders
          ...action.payload.data.map((order) => ({ ...order, platform: "Amazon.in" })), // Add new Amazon orders
        ];
        state.error.amazon = null;
      })
      .addCase(fetchAmazonOrders.rejected, (state, action) => {
        state.isLoading.amazon = false;
        state.error.amazon = action.payload;
      });

    // Flipkart Orders
    builder
      .addCase(fetchFlipkartOrders.fulfilled, (state, action) => {
        state.isLoading.flipkart = false;

        // Ensure the payload exists and contains orderItems before spreading
        const flipkartOrders = action?.payload?.data?.data?.orderItems || [];

        if (!Array.isArray(flipkartOrders)) {
          console.error("Invalid Flipkart response structure:", action.payload);
          state.error.flipkart = "Invalid Flipkart response structure.";
          return;
        }

        state.orders = [
          ...state.orders.filter((order) => order.platform !== "Flipkart"), // Remove old Flipkart orders
          ...flipkartOrders.map((order) => ({ ...order, platform: "Flipkart" })), // Add new Flipkart orders
        ];

        state.error.flipkart = null;
      });

  },
});

export default ordersSlice.reducer;