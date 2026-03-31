import { useEffect, useState } from "react";
import { Navbar, NavbarContent } from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Avatar } from "@heroui/avatar";
import { Badge } from "@heroui/badge";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";

import { useFrappeAuth, useFrappePostCall } from "frappe-react-sdk";
import { useAppSelector } from "../../app/hooks";
import { ThemeSwitcher } from "../../lib/ThemeSwitcher";
import {
  AnimatedNotificationIcon,
  HamburgerIcon,
  ReadDotIcon,
  UnReadDotIcon,
  SearchIcon,
} from "../../assets/icons";
import HeaderSearch from "./HeaderSearch";

const Header = ({ onOpen }: { onOpen: () => void }) => {
  const { currentUser, logout } = useFrappeAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [userImage, setUserImage] = useState("");

  const doctypes = useAppSelector((state) => state.sidemenu.doctypes);

  const { call: getNotifications, isCompleted } = useFrappePostCall(
    "frappe.desk.doctype.notification_log.notification_log.get_notification_logs"
  );

  const handleClearCache = () => {
    frappe.xcall("frappe.sessions.clear").then((message: string) => {
      frappe.show_alert({ message, indicator: "info" });
      location.reload();
    });
  };

  // Notifications & user image
  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await getNotifications({ limit: 20 });
      setNotifications(res.message?.notification_logs || []);
      const userInfo = res.message?.user_info?.[currentUser!];
      if (userInfo) setUserImage(userInfo.image ?? "");
    };
    fetchNotifications();

    const handleShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        handleClearCache();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [currentUser]);

  return (
    <Navbar
      maxWidth="full"
      className="z-20 bg-content1 rounded-md shadow-medium"
    >
      <NavbarContent justify="start" className="gap-4">
        <Button
          onPress={onOpen}
          isIconOnly
          variant="light"
          className="lg:hidden"
        >
          <HamburgerIcon />
        </Button>

        {/* Search */}
        <HeaderSearch />
        <ThemeSwitcher />
      </NavbarContent>

      <NavbarContent justify="end" className="gap-3">
        {/* Notifications */}
        <Dropdown placement="bottom-end" backdrop="opaque" className="max-h-96">
          <DropdownTrigger>
            <Button
              isLoading={!isCompleted}
              isIconOnly
              variant="light"
              color="secondary"
            >
              <Badge
                color="warning"
                isInvisible={!notifications.some((n) => !n.read)}
                content={notifications.reduce(
                  (total, n) => (n.read ? total : total + 1),
                  0
                )}
                variant="solid"
              >
                <AnimatedNotificationIcon />
              </Badge>
            </Button>
          </DropdownTrigger>

          <DropdownMenu emptyContent="No notifications">
            {notifications.map((notification) => (
              <DropdownItem
                key={notification.name}
                startContent={
                  notification.read ? <ReadDotIcon /> : <UnReadDotIcon />
                }
              >
                {notification.subject}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>

        {/* User */}
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              src={userImage}
              name={currentUser!}
              size="sm"
              className="cursor-pointer"
            />
          </DropdownTrigger>

          <DropdownMenu
            disabledKeys={["profile"]}
            aria-label="Profile Actions"
            variant="flat"
          >
            <DropdownItem key="profile" className="h-14 gap-2">
              <p className="font-semibold">Hello,</p>
              <p className="font-semibold">{currentUser}</p>
            </DropdownItem>
            <DropdownItem
              onPress={handleClearCache}
              key="refresh"
              color="primary"
              shortcut="Ctrl Shift R"
              className="justify-between"
            >
              Refresh
            </DropdownItem>
            <DropdownItem key="logout" color="danger" onPress={logout}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </Navbar>
  );
};

export default Header;
