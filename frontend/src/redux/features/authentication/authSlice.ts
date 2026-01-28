import { createSlice } from "@reduxjs/toolkit";
import { fetchUser } from "./fetchUser";

// 1. Define the interface for your User data
export interface User {
  _id: string;
  email: string;
  fullName: {
    firstName: string;
    lastName: string;
  };
}

// 2. Define the interface for your Slice State
interface AuthState {
  user: User | null; // This allows 'user' to be either the object OR null
  isLoading: boolean;
  isError: boolean;
}

// 3. Apply the AuthState interface to initialState
const initialState: AuthState = {
  user: null,
  isLoading: false,
  isError: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState, // TypeScript now knows the structure of this state
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchUser.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload as User;
    });
    builder.addCase(fetchUser.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.user = null;
      console.log("Error", action.payload);
    });
  },
});

export default authSlice.reducer;
