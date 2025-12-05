import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchSevas = createAsyncThunk(
  'sevas/fetchSevas',
  async ({ page = 1, pageSize = 10 } = {}) => {
    const mockSevas = [
      { id: 1, title: "Maha Aarti", media: "https://media.istockphoto.com/id/1166535283/photo/sacred-fire.jpg?s=1024x1024&w=is&k=20&c=vT39__gejBBKxB1tZ0Jsgs9ZA21DZj-GhSKVOJWLVFk=", price: 500, discountedPrice: 300, description: "Evening aarti booking" },
      { id: 2, title: "Rudrabhishek", media: "", price: 800, discountedPrice: 500, description: "Rudrabhishek pooja" },
      { id: 3, title: "Vishnu Sahasranama", media: "", price: 600, discountedPrice: 400, description: "Morning pooja service" },
      { id: 4, title: "Ganapati Homam", media: "", price: 1200, discountedPrice: 900, description: "Special Homam booking" },
      { id: 5, title: "Navgrah Shanti", media: "", price: 2000, discountedPrice: 1500, description: "Navgrah Shanti pooja" },
      { id: 6, title: "Satyanarayan Katha", media: "", price: 1500, discountedPrice: 1100, description: "Katha & Prasad service" },
      { id: 7, title: "Sai Baba Aarti", media: "", price: 400, discountedPrice: 250, description: "Sai Baba Mandir aarti" },
      { id: 8, title: "Hanuman Chalisa Paath", media: "", price: 300, discountedPrice: 200, description: "Paath for strength" },
      { id: 9, title: "Laxmi Poojan", media: "", price: 1000, discountedPrice: 750, description: "Wealth & prosperity pooja" },
      { id: 10, title: "Satyanarayan Katha 2", media: "", price: 1200, discountedPrice: 900, description: "Katha & Prasad service" },
      { id: 11, title: "Special Homam 2", media: "", price: 1300, discountedPrice: 950, description: "Special Homam booking" },
    ];

    const total = mockSevas.length;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const items = mockSevas.slice(start, end);
    const hasMore = end < total;

    // simulate latency
    await new Promise((r) => setTimeout(r, 200));
    return { items, page, pageSize, total, hasMore };
  }
);

const initialState = {
  items: [],
  page: 1,
  pageSize: 10,
  total: 0,
  hasMore: false,
  loading: false,
  error: null,
};

const sevaSlice = createSlice({
  name: 'sevas',
  initialState,
  reducers: {
    clearSevas(state) {
      state.items = [];
      state.page = 1;
      state.total = 0;
      state.hasMore = false;
      state.loading = false;
      state.error = null;
    },
    appendSevas(state, action) {
      state.items = state.items.concat(action.payload);
    },
    setPage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSevas.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSevas.fulfilled, (state, action) => {
        const { items, page, pageSize, total, hasMore } = action.payload;
        if (page === 1) state.items = items;
        else state.items = state.items.concat(items);
        state.page = page;
        state.pageSize = pageSize;
        state.total = total;
        state.hasMore = hasMore;
        state.loading = false;
      })
      .addCase(fetchSevas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Failed to load';
      });
  },
});

export const { clearSevas, appendSevas, setPage } = sevaSlice.actions;
export default sevaSlice.reducer;

// selectors
export const selectSevaState = (state) => state.sevas || initialState;
export const selectSevas = (state) => selectSevaState(state).items;
export const selectSevaLoading = (state) => selectSevaState(state).loading;
export const selectSevaHasMore = (state) => selectSevaState(state).hasMore;
export const selectSevaPage = (state) => selectSevaState(state).page;
export const selectSevaError = (state) => selectSevaState(state).error;