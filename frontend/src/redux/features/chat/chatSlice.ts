import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export interface Message {
  role: "user" | "model" | "ai"; // Added 'ai' to match your prepare logic
  content: string;
  id?: string; // Added to match prepare logic
  ts?: number; // Added to match prepare logic
  error?: boolean;
}

export interface Chat {
  _id: string; // Keep as _id for MongoDB consistency
  title: string;
  messages: Message[];
}

export interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  isLoading: boolean;
  input: string;
  isSending: boolean;
}

const initialState: ChatState = {
  chats: [],
  isLoading: false,
  activeChatId: null,
  input: "",
  isSending: false,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload;
    },
    selectChat: (state, action: PayloadAction<string>) => {
      state.activeChatId = action.payload;
    },
    startNewChat: (state, action: PayloadAction<Chat>) => {
      state.chats.unshift(action.payload);
      state.activeChatId = action.payload._id;
    },
    deleteChat: (state, action: PayloadAction<string>) => {
      state.chats = state.chats.filter((chat) => chat._id !== action.payload);
      if (state.activeChatId === action.payload) {
        state.activeChatId = null;
      }
    },
    setInput: (state, action: PayloadAction<string>) => {
      state.input = action.payload;
    },
    // Typically sendingStarted/Finished don't need a payload,
    // they just toggle a boolean. I've simplified them here.
    sendingStarted: (state) => {
      state.isSending = true;
    },
    sendingFinished: (state) => {
      state.isSending = false;
    },
    addUserMessage: {
      reducer(
        state,
        action: PayloadAction<{ chatId: string; message: Message }>,
      ) {
        const { chatId, message } = action.payload;
        // FIX: Use _id instead of id
        const chat = state.chats.find((c) => c._id === chatId);
        if (!chat) return;

        if (chat.messages.length === 0) {
          chat.title =
            message.content.slice(0, 40) +
            (message.content.length > 40 ? "…" : "");
        }
        chat.messages.push(message);
      },
      prepare(chatId: string, content: string) {
        return {
          payload: {
            chatId,
            message: {
              id: nanoid(),
              role: "user" as const,
              content,
              ts: Date.now(),
            },
          },
        };
      },
    },
    addAIMessage: {
      reducer(
        state,
        action: PayloadAction<{ chatId: string; message: Message }>,
      ) {
        const { chatId, message } = action.payload;
        // FIX: Use _id instead of id
        const chat = state.chats.find((c) => c._id === chatId);
        if (!chat) return;
        chat.messages.push(message);
      },
      prepare(chatId: string, content: string, error = false) {
        return {
          payload: {
            chatId,
            message: {
              id: nanoid(),
              role: "model" as const,
              content,
              ts: Date.now(),
              ...(error ? { error: true } : {}),
            },
          },
        };
      },
    },
  },
});

export default chatSlice.reducer;
export const {
  startNewChat,
  deleteChat,
  setChats,
  selectChat,
  setInput,
  sendingStarted,
  sendingFinished,
  addUserMessage,
  addAIMessage,
} = chatSlice.actions;
