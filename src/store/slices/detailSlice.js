import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Eksekusi API secara asinkron dengan Redux Thunk
export const fetchRestaurantDetail = createAsyncThunk(
  'detail/fetchDetail',
  async (id) => {
    const response = await axios.get(`https://restaurant-api.dicoding.dev/detail/${id}`);
    if (response.data.error) {
      throw new Error(response.data.message);
    }
    return response.data.restaurant;
  }
);

const initialState = {
  data: null,
  loading: false,
  error: null,
};

const detailSlice = createSlice({
  name: 'detail',
  initialState,
  reducers: {
    clearDetail: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurantDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurantDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchRestaurantDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearDetail } = detailSlice.actions;
export default detailSlice.reducer;
