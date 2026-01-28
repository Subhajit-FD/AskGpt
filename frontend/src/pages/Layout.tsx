import { AppSidebar } from "@/components/custom/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Home from "./Home";

const Layout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <section className="w-full">
        <SidebarTrigger />
        <Home />
      </section>
    </SidebarProvider>
  );
};

export default Layout;
