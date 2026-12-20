import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

axios.defaults.withCredentials = true;

import getConfig from 'next/config';
import { useSelector } from 'react-redux';

const { publicRuntimeConfig } = getConfig();

const apiUrl = publicRuntimeConfig.API_BASE_URL;
const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
const refreshToken = process.env.NEXT_PUBLIC_REFRESH_TOKEN;


const url = apiUrl;


export const addProduct = createAsyncThunk('product/add', async (productData, { rejectWithValue }) => {
  const token = localStorage.getItem('jwtToken');
  // const { name, price, description, inventoryCount, category } = productData;
  try {
    const response = await axios.post(`${url}/api/productList/add`, productData, { headers: { token }, withCredentials: true });
    return response.data;

  } catch (error) {
    return rejectWithValue(error.response?.data || 'failed to add product , please try again !');
  }
})

// export const loadProduct = createAsyncThunk('api/product', async (page, { rejectWithValue }) => {
//     const token = localStorage.getItem('jwtToken');

//     try {
//         const response = await axios.post(`${url}/api/product?page=${page}`, {}, { headers: { token } , withCredentials:true });
//         return response.data;
//     } catch (error) {
//         return rejectWithValue(error.response?.data || 'Somwthing went wrong please referesh the page !');
//     }
// });
// export const loadProduct = createAsyncThunk('api/product', async (page, { rejectWithValue }) => {
//     const token = localStorage.getItem('jwtToken');

//     try {
//         const response = await axios.get(`${url}/api/productList/getListing`, {}, { headers: { token } , withCredentials:true });
//         return response.data;
//     } catch (error) {
//         return rejectWithValue(error.response?.data || 'Somwthing went wrong please referesh the page !');
//     }
// });


export const GetFlipkartListing = createAsyncThunk('getflipkartlisting', async (payload, { rejectWithValue }) => {
  const token = localStorage.getItem('jwtToken');
  try {
    const response = await axios.post(`${url}/api/flipkart/search-listing`, payload, { headers: { token }, withCredentials: true });
    return response.data;

  } catch (error) {
    return rejectWithValue(error.response?.data || 'failed to get flipkart listing , please try again !');
  }
})
export const GetFlipkartOrders = createAsyncThunk('getflipkartOrder', async (payload, { rejectWithValue }) => {
  const token = localStorage.getItem('jwtToken');
  try {
    const response = await axios.post(`${url}/api/flipkart/order-management/getAllOrders`, payload, { headers: { token }, withCredentials: true });
    return response.data;

  } catch (error) {
    return rejectWithValue(error.response?.data || 'failed to get flipkart listing , please try again !');
  }
})


export const GetFlipkartSKUProduct = createAsyncThunk('getflipkartskuproduct', async (payload, { rejectWithValue }) => {
  const token = localStorage.getItem('jwtToken');
  try {
    const response = await axios.post(`${url}/api/flipkart/inventory-management/fetchListings`, payload, { headers: { token }, withCredentials: true });
    return response.data;

  } catch (error) {
    return rejectWithValue(error.response?.data || 'failed to get flipkart listing , please try again !');
  }
})


export const loadProduct = createAsyncThunk(
  'api/product',
  async (page, { rejectWithValue, getState }) => {
    const token = localStorage.getItem('jwtToken');
    const state = getState(); // Access the Redux state to get user data
    const businessInformation = state.user?.user?.user;
    const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
    const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
    // const refreshToken = process.env.NEXT_PUBLIC_REFRESH_TOKEN;
    // const businessInformation = data?.payload?.user?.businessInformation

    if (!businessInformation?.amazon) {
      return rejectWithValue('Amazon business information is missing!');
    }
    const sellerId = businessInformation.amazon.sellingPartnerId;
    const marketplaceId = "A21TJRUUN4KGV";
    const refreshToken = businessInformation.amazon.refreshToken;

    try {
      const payload = {
        sellerId: sellerId,
        marketplaceId: marketplaceId,
        refreshToken,
        clientSecret,
        clientId,
      }
      const response = await axios.post(
        `${url}/api/productList/listing`,
        // {
        //   // params: {
        //     sellerId:sellerId,
        //     marketplaceId:marketplaceId,
        //     refreshToken,
        //     clientSecret,
        //     clientId
        //   // },
        // },
        payload,
        { headers: { token }, withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || 'Something went wrong, please refresh the page!'
      );
    }
  }
);

export const GetFlipkartDashboardAnalytics = createAsyncThunk(
  'getFlipkartDashboardAnalytics',
  async (payload, { rejectWithValue }) => {
    const token = localStorage.getItem('jwtToken');
    try {
      const response = await axios.post(
        `${url}/api/flipkart/inventory-management/dashboard-analytics`,
        payload,
        { headers: { token }, withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || 'Failed to fetch dashboard analytics, please try again!'
      );
    }
  }
);

// Example useEffect to trigger the API call
// useEffect(() => {
//   dispatch(loadProduct()).then((response) => {
//     console.log('Product listing response:', response);
//   });
// }, [dispatch]);




const productSlice = createSlice({
  name: 'product',
  initialState: {
    product: null,
    flipkartListing: null,
    flipkartSKUProduct: null,
    dashboardAnalytics: [],
    isLoading: false,
    error: null,
  },
  reducers: {

  },
  extraReducers: builder => {
    builder.addCase(addProduct.pending, state => {
      state.isLoading = true;
      state.error = null;
    }).addCase(addProduct.fulfilled, (state, action) => {
      state.isLoading = false;
      state.product = action.payload;
      state.error = null;
    }).addCase(addProduct.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    })


      .addCase(loadProduct.pending, state => {
        state.isLoading = true;
        state.error = null;
      }).addCase(loadProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.product = action.payload;
        state.error = null;
      }).addCase(loadProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(GetFlipkartListing.pending, state => {
        state.isLoading = true;
        state.error = null;
      }).addCase(GetFlipkartListing.fulfilled, (state, action) => {
        state.isLoading = false;
        state.flipkartListing = action.payload;
        state.error = null;
      }).addCase(GetFlipkartListing.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(GetFlipkartSKUProduct.pending, state => {
        state.isLoading = true;
        state.error = null;
      }).addCase(GetFlipkartSKUProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.flipkartSKUProduct = action.payload;
        state.error = null;
      }).addCase(GetFlipkartSKUProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(GetFlipkartDashboardAnalytics.pending, state => {
        state.isLoading = true;
        state.error = null;
      }).addCase(GetFlipkartDashboardAnalytics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dashboardAnalytics = [{ platform: "Flipkart", value: action.payload.data }];
        state.error = null;
      }).addCase(GetFlipkartDashboardAnalytics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
  }
})

export default productSlice.reducer;