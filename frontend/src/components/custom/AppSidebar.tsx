import { LogOut, Settings, SquarePen } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import * as cookie from "cookie";
import axios from "@/utils/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PopupModel from "./PopupModel";
import { fetchChats } from "@/redux/features/chat/fetchChats";
import { startNewChat, selectChat } from "@/redux/features/chat/chatSlice";

export function AppSidebar() {
  const token = cookie.parse(document.cookie).token;
  const user = useAppSelector((state) => state.auth.user);
  const chats = useAppSelector((state) => state.chat.chats);
  const activeChatId = useAppSelector((state) => state.chat.activeChatId);
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchChats());
  }, [dispatch]);

  const handleCreateChat = async (newTitle: string) => {
    try {
      const response = await axios.post("/chat", { title: newTitle });
      dispatch(startNewChat(response.data.chat));
      setOpen(false);
      toast.success("Chat created!");
    } catch (error) {
      toast.error("Failed to create chat");
    }
  };

  const logoutHandler = async () => {
    await axios.get("/auth/logout");
    navigate("/login");
    toast.success("Logout successfully");
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center justify-between w-full">
            <p>Welcome, <span className="capitalize">{user?.fullName?.firstName}</span></p>
            <PopupModel
              open={open}
              onOpenChange={setOpen}
              trigger={
                <SidebarMenuButton className="w-fit">
                  <SquarePen />
                </SidebarMenuButton>
              }
              title="Create New Chat"
              description="Enter a title for your new session."
              onConfirm={handleCreateChat}
            />
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {chats.map((chat) => (
                <SidebarMenuItem key={chat._id}>
                  <SidebarMenuButton 
                    isActive={activeChatId === chat._id}
                    onClick={() => dispatch(selectChat(chat._id))}
                  >
                    <span className="truncate">{chat.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>

          
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center justify-between">
            <SidebarMenuButton>
              <Settings />
              <h2>Settings</h2>
            </SidebarMenuButton>
            {token && (
              <SidebarMenuButton onClick={logoutHandler}>
                <LogOut />
                <p>Logout</p>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}