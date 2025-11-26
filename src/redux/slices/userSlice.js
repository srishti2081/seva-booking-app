import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const checkUserExists = createAsyncThunk(
  "user/checkUserExists",
  async (contact) => {
    // mock: if last digit is 5 -> exists
    return String(contact).endsWith("5");
  }
);

export const sendOtp = createAsyncThunk(
  "user/sendOtp",
  async (contact) => {
    // mock send
    await new Promise((r) => setTimeout(r, 150));
    return { success: true };
  }
);

export const verifyOtp = createAsyncThunk(
  "user/verifyOtp",
  async ({ contact, otp }) => {
    // accept any OTP
    await new Promise((r) => setTimeout(r, 150));
    return { id: 1, name: "Demo User", email: "demo@example.com", contact };
  }
);

export const createUser = createAsyncThunk(
  "user/createUser",
  async ({ name, email, contact }) => {
    await new Promise((r) => setTimeout(r, 150));
    return { id: Math.floor(Math.random() * 9000) + 100, name, email, contact };
  }
);

export const getUserDetails = createAsyncThunk(
  "user/getUserDetails",
  async (id) => {
    await new Promise((r) => setTimeout(r, 120));
    return { id, name: "Existing User", email: "existing@example.com", contact: "9876543210" };
  }
);

const initialState = {
  contact: "",
  exists: null,
  otpSent: false,
  otpVerified: false,
  user: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetUserFlow(state) {
      state.contact = "";
      state.exists = null;
      state.otpSent = false;
      state.otpVerified = false;
      state.user = null;
      state.error = null;
    },
    setContact(state, action) {
      state.contact = action.payload;
    },
    logout(state) {
      state.contact = "";
      state.exists = null;
      state.otpSent = false;
      state.otpVerified = false;
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkUserExists.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(checkUserExists.fulfilled, (s, a) => { s.exists = a.payload; s.loading = false; })
      .addCase(checkUserExists.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(sendOtp.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(sendOtp.fulfilled, (s) => { s.otpSent = true; s.loading = false; })
      .addCase(sendOtp.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(verifyOtp.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(verifyOtp.fulfilled, (s, a) => { s.otpVerified = true; s.user = a.payload; s.loading = false; })
      .addCase(verifyOtp.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(createUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(createUser.fulfilled, (s, a) => { s.user = a.payload; s.loading = false; })
      .addCase(createUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(getUserDetails.fulfilled, (s, a) => { s.user = a.payload; });
  },
});

export const { resetUserFlow, setContact, logout } = userSlice.actions;
export default userSlice.reducer;

export const selectUser = (state) => state.user.user;
export const selectUserExists = (state) => state.user.exists;
export const selectOtpSent = (state) => state.user.otpSent;
export const selectOtpVerified = (state) => state.user.otpVerified;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error;