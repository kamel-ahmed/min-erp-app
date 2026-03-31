// Layout.tsx
import { useState } from "react";
import { Outlet, useHref, useNavigate, useParams } from "react-router";
import Sidemenu from "../components/Sidemenu";
import Header from "../components/Header";
import Actions from "../components/Actions";
import { HeroUIProvider } from "@heroui/system";
import { useFrappeAuth } from "frappe-react-sdk";
import { Spinner } from "@heroui/spinner";
import { Drawer, DrawerContent } from "@heroui/drawer";
import { useDisclosure } from "@heroui/modal";
import UiWrapper from "../components/ui/UiWrapper";
import Wrapper from "../components/Modals/Wrapper";

const Layout = () => {
  const cachedCollapsed = localStorage.getItem("menuCollapsed");
  const [collapsed, setCollapsed] = useState(
    cachedCollapsed ? JSON.parse(cachedCollapsed) : false
  );

  const { currentUser, isLoading: userInfoLoading } = useFrappeAuth();
  const navigate = useNavigate();
  const { doctype } = useParams();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  if (userInfoLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner className="animate-pulse" label="Loading User Info..." />
      </div>
    );
  }

  // if (RoutesData.message) {
  //   dispatch(setDoctypeInfo(RoutesData.message));
  // }

  if (!currentUser) {
    return (
      <HeroUIProvider>
        <Wrapper />
      </HeroUIProvider>
    );
  }

  return (
    <HeroUIProvider navigate={navigate} useHref={useHref}>
      <div className="grid lg:grid-cols-[auto_1fr] h-screen bg-primary">
        {/* Sidebar */}
        <div
          className={`transition-all hidden lg:block duration-300 bg-background
          ${collapsed ? "w-16" : "w-64"}
          `}
        >
          <Sidemenu collapsed={collapsed} setCollapsed={setCollapsed} />
        </div>

        <Drawer
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          placement="left"
          className="w-auto"
        >
          <DrawerContent className="bg-background">
            <Sidemenu
              collapsed={collapsed}
              setCollapsed={setCollapsed}
              isMobile={true}
            />
          </DrawerContent>
        </Drawer>

        {/* Main Content */}
        <div className="flex flex-col bg-background gap-6 p-6 overflow-y-auto">
          <Header onOpen={onOpen} />
          {doctype ? (
            <div className="flex justify-between">
              <Actions />
            </div>
          ) : null}
          <div className="flex-1">
            <Outlet />
          </div>
        </div>
      </div>
      <UiWrapper />
    </HeroUIProvider>
  );
};

export default Layout;
