import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

axios.defaults.withCredentials = true;

import getConfig from 'next/config';
import { date } from 'yup';

const { publicRuntimeConfig } = getConfig();
const apiUrl = publicRuntimeConfig.API_BASE_URL;


const url = apiUrl;

export const getOrders = createAsyncThunk(
  'api/orders',
  async (page, { rejectWithValue, getState }) => {
    const token = localStorage.getItem('jwtToken');
    const state = getState(); // Access the Redux state to get user data
    const businessInformation = state.user?.user?.user?.businessInformation;

    if (!businessInformation?.amazon) {
      return rejectWithValue('Amazon business information is missing!');
    }

    const sellerId = businessInformation.amazon.sellerId;
    const marketplaceId = businessInformation.amazon.marketplace;

    try {
      const response = await axios.post(
        `${url}/api/productList/orders`,
        {
          params: {
            sellerId,
            marketplaceId,
          },
        },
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

// Thunk action to fetch Flipkart orders
export const getFlipkartOrders = createAsyncThunk(
  'api/flipkartOrders',
  async (_, { rejectWithValue }) => {
    const currentDate = new Date();
    const toDate = currentDate.toISOString().split('T')[0]; 

    
    const fromDate = new Date(currentDate);
    fromDate.setMonth(currentDate.getMonth() - 1);
    const formattedFromDate = fromDate.toISOString().split('T')[0];
    const token = localStorage.getItem('jwtToken');
    const payload = {
      accessToken: {token},
      fromDate: formattedFromDate,
      toDate: toDate,
      pageSize: 5
    };

    try {
      const response = await axios.post(
        `${url}/flipkart/order-management/getAllOrders`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data; // Return the data to be used in the fulfilled case
    } catch (error) {
      return rejectWithValue(
        error.response?.data || 'Failed to fetch Flipkart orders!'
      );
    }
  }
);




const productOrderSlice = createSlice({
    name: 'orders',
    initialState: {
        orders:null,
        flipkartOrders: null,
        isLoading: false,
        error: null,
    },
    reducers: {

    },
    extraReducers: builder => {
        builder.addCase(getOrders.pending, state => {
          state.isLoading = true;
          state.error = null;
        })
        .addCase(getOrders.fulfilled, (state, action) => {
          state.isLoading = false;
          state.orders = action.payload;  // orders are updated here
          state.error = null;
        })
        .addCase(getOrders.rejected, (state, action) => {
          state.isLoading = false;
          state.error = action.payload;
        });

        // Handle Flipkart orders
    builder.addCase(getFlipkartOrders.pending, state => {
      state.isLoading = true;
      state.error = null;
    })
    .addCase(getFlipkartOrders.fulfilled, (state, action) => {
      state.isLoading = false;
      state.flipkartOrders = action.payload;  // Flipkart orders are updated here
      state.error = null;
    })
    .addCase(getFlipkartOrders.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    }
})

export default productOrderSlice.reducer;
