import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "@/utils/axios";

export const fetchChats = createAsyncThunk("fetchChats", async () => {
  const res = await axios.get("/chat");
  console.log(res.data.chats);
  return res.data.chats;
});
