import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import ChatMessages from "./ChatMessages";
import ChatComposer from "./ChatComposer";
import { useEffect, useState, useCallback } from "react";
import axios from "@/utils/axios";
import { io, Socket } from "socket.io-client";
import {
  sendingFinished,
  sendingStarted,
  setChats,
  setInput,
} from "@/redux/features/chat/chatSlice";
import type { Message } from "@/redux/features/chat/chatSlice";

const Chat = () => {
  // 1. Properly type your messages state using your interface
  const [messages, setMessages] = useState<Message[]>([]);

  // 2. Properly type the Socket state
  const [socket, setSocket] = useState<Socket | null>(null);

  const input = useAppSelector((state) => state.chat.input);
  const isSending = useAppSelector((state) => state.chat.isSending);
  const activeChatId = useAppSelector((state) => state.chat.activeChatId);
  const dispatch = useAppDispatch();

  // 3. Effect for initial data and Socket connection
  useEffect(() => {
    // Sync chats list with sidebar
    axios.get("/chat").then((response) => {
      dispatch(setChats(response.data.chats.reverse()));
    });

    // Replace with your actual backend URL (make sure it's not hardcoded for production)
    const tempSocket: Socket = io("https://askgpt-x01i.onrender.com", {
      withCredentials: true,
    });

    tempSocket.on("ai-response", (messagePayload: { content: string }) => {
      setMessages((prev) => [
        ...prev,
        {
          role: "model", // Use 'model' or 'ai' based on your ChatMessages logic
          content: messagePayload.content,
        },
      ]);
      dispatch(sendingFinished());
    });

    setSocket(tempSocket);

    // Cleanup socket on unmount
    return () => {
      tempSocket.disconnect();
    };
  }, [dispatch]);

  // 4. IMPORTANT: Clear/Fetch messages when the user switches chats
  useEffect(() => {
    if (activeChatId) {
      axios
        .get(`/chat/messages/${activeChatId}`)
        .then((response) => {
          setMessages(response.data.messages);
        })
        .catch(() => setMessages([]));
    } else {
      setMessages([]);
    }
  }, [activeChatId]);

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || !activeChatId || isSending || !socket) return;

    dispatch(sendingStarted());

    // Optimistic UI update
    const userMessage: Message = {
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    dispatch(setInput(""));

    socket.emit("ai-message", {
      chat: activeChatId,
      content: trimmed,
    });
  }, [input, activeChatId, isSending, socket, dispatch]);

  return (
    <div className="flex flex-col w-full h-full min-h-[calc(100vh-2rem)]">
      {/* Welcome Screen */}
      {!activeChatId && messages.length === 0 && (
        <div className="flex flex-col items-center justify-center flex-1 text-center p-6 space-y-4">
          <div className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
            Early Preview
          </div>
          <h1 className="text-4xl font-bold tracking-tight">AskGPT</h1>
          <p className="max-w-md text-muted-foreground">
            Ask anything. Your chats stay in the sidebar so you can pick up
            where you left off.
          </p>
        </div>
      )}

      {/* Message List */}
      <div className="flex-1 overflow-hidden relative">
        <ChatMessages messages={messages} isSending={isSending} />
      </div>

      {/* Input Area */}
      {activeChatId && (
        <ChatComposer
          input={input}
          setInput={(v) => dispatch(setInput(v))}
          onSend={sendMessage}
          isSending={isSending}
        />
      )}
    </div>
  );
};

export default Chat;
