import { AppSidebar } from "@/components/custom/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <section className="w-full">
        <SidebarTrigger />
        <Outlet />
      </section>
    </SidebarProvider>
  );
};

export default Layout;
