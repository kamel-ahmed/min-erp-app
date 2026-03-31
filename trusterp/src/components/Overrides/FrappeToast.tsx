import { addToast } from "@heroui/toast";

type FrappeIndicator = "orange" | "yellow" | "blue" | "green" | "red";

const FrappeToast = () => {
  frappe.show_alert = frappe.toast = (
    message: string | { message: string },
    indicator?: FrappeIndicator,
    timeout?: number
  ) => {
    if (typeof message === "string") {
      message = { message };
    }
    const indicator_map: Record<
      FrappeIndicator,
      "warning" | "success" | "danger" | "primary"
    > = {
      orange: "warning",
      yellow: "warning",
      blue: "primary",
      green: "success",
      red: "danger",
    };
    addToast({
      title: message.message,
      timeout: timeout || 7000,
      shouldShowTimeoutProgress: true,
      color: indicator_map[indicator || "blue"],
    });
  };

  return null;
};

export default FrappeToast;
