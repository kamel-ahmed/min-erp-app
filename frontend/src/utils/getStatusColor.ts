export const getStatusColor = (
  status: string
): "danger" | "default" | "warning" | "primary" | "secondary" | "success" => {
  const statusColorMap: Record<
    string,
    "danger" | "default" | "warning" | "primary" | "secondary" | "success"
  > = {
    Open: "secondary",
    Closed: "primary",
    Cancelled: "danger",
    Draft: "danger",
    Paid: "success",
    Approved: "success",
    Rejected: "danger",
    Pending: "warning",
  };
  return statusColorMap[status] || "danger";
};
