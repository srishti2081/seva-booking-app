import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchAddressByPincode = createAsyncThunk(
  "address/fetchAddressByPincode",
  async (pincode) => {
    if (String(pincode).length !== 6) throw new Error("Invalid Pincode");
    await new Promise((r) => setTimeout(r, 120));
    return { city: "Churchgate", district: "Mumbai", state: "Maharashtra" };
  }
);

const initialState = {
  pincode: "",
  city: "",
  district: "",
  state: "",
  loading: false,
  error: null,
};

const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    setPincode(state, action) { state.pincode = action.payload; },
    resetAddress(state) {
      state.pincode = ""; state.city = ""; state.district = ""; state.state = ""; state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddressByPincode.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchAddressByPincode.fulfilled, (s, a) => { s.city = a.payload.city; s.district = a.payload.district; s.state = a.payload.state; s.loading = false; })
      .addCase(fetchAddressByPincode.rejected, (s, a) => { s.loading = false; s.error = a.payload; s.city = ""; s.district = ""; s.state = ""; });
  },
});

export const { setPincode, resetAddress } = addressSlice.actions;
export default addressSlice.reducer;

export const selectAddress = (state) => state.address;
export const selectPincode = (state) => state.address.pincode;
export const selectCity = (state) => state.address.city;
export const selectDistrict = (state) => state.address.district;
export const selectState = (state) => state.address.state;
export const selectAddressLoading = (state) => state.address.loading;
export const selectAddressError = (state) => state.address.error;