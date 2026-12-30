import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import { axiosInstanceServer } from '../../api/axios';

export const fetchFilteredMovies = createAsyncThunk(
  'moviesFilter/fetchMovies',
  async (_, thunkAPI) => {
    try {
      const {data} = await axiosInstanceServer.get('/movies', {
        params: {
          // Параметри для фільтрів
          // _limit: 5,
          // page: 1,
        },
      });
      // console.log('data :>> ', data);

      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const initialFilters = {
  query: '',
  yearAfter: null,
  yearBefore: null,
  genres: [],
  countries: [], // масив id або об'єктів { id, name } для тегів
  actors: [],
  directors: [],
  ageRating: null,
  sort: 'rating',
};

const filterPageSlice = createSlice({
  name: 'moviesFilter',
  initialState: {
    filters: initialFilters,
    pagination: {page: 1, limit: 8, total: 0, totalPages: 1},
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    updateFilters (state, action) {
      state.filters = {...state.filters, ...action.payload};
      state.pagination.page = 1; // гарантоване скидання на 1 сторінку
    },
    setPage (state, action) {
      state.pagination.page = action.payload;
    },
    resetFilters (state) {
      state.filters = initialFilters;
      state.pagination.page = 1;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchFilteredMovies.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFilteredMovies.fulfilled, (state, {payload}) => {
        state.status = 'successed';
        state.items = payload.items;
        state.pagination.total = action.payload.total;
        state.pagination.totalPages = action.payload.totalPages;
      })
      .addCase(fetchFilteredMovies.rejected, (state, action) => {
        // Якщо запит скасували через новий клік — це не помилка
        if (action.meta.aborted) return;
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

const {reduser, actions} = filterPageSlice;
export const {updateFilters, resetFilters, setPage} = actions;
export default reduser;
