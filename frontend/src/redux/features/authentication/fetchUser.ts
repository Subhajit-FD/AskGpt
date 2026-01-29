import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "@/utils/axios"

export const fetchUser = createAsyncThunk("fetchUser", async () => {
  const res = await axios.get("/auth/user")
  return res.data.user;
});