// src/store/thunks/fetchProductTypes.js
import { getProductTypes } from "@/services/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
// import { getProductTypes } from "../../api/productTypesApi";

export const fetchProductTypes = createAsyncThunk(
  "productTypes/fetch",
  async ({ marketplaceId, searchKeyword }, { rejectWithValue, getState }) => {
    try {
      const token = localStorage.getItem("jwtToken");
      const state = getState();
      const businessInformation = state.user?.user?.user;

      if (!businessInformation?.amazon) {
        return rejectWithValue("Amazon business information is missing!");
      }

      const clientSecret = process.env.NEXT_PUBLIC_CLIENT_SECRET;
      const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
      const { refreshToken } = businessInformation.amazon;

      const response = await getProductTypes({
        marketplaceId,
        searchKeyword,
        clientId,
        clientSecret,
        refreshToken,
        token,
      });

      return response.data.productTypes || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch product types, please try again!"
      );
    }
  }
);
