import React from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell,  } from "@heroui/table";
import { Icon } from "@iconify/react";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { User } from "@heroui/user"
import { Tooltip } from "@heroui/tooltip"

const statusColorMap: Record<string, "success" | "warning" | "danger"> = {
  completed: "success",
  processing: "warning",
  cancelled: "danger",
};

const salesData = [
  {
    id: 1,
    customer: {
      name: "Tony Reichert",
      email: "tony@example.com",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=1",
    },
    amount: "$450.00",
    status: "completed",
    date: "2023-11-14",
    items: 5,
  },
  {
    id: 2,
    customer: {
      name: "Zoey Lang",
      email: "zoey@example.com",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=2",
    },
    amount: "$320.00",
    status: "processing",
    date: "2023-11-13",
    items: 3,
  },
  {
    id: 3,
    customer: {
      name: "Jane Fisher",
      email: "jane@example.com",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=3",
    },
    amount: "$675.00",
    status: "completed",
    date: "2023-11-12",
    items: 7,
  },
  {
    id: 4,
    customer: {
      name: "William Howard",
      email: "william@example.com",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=4",
    },
    amount: "$180.00",
    status: "cancelled",
    date: "2023-11-11",
    items: 2,
  },
  {
    id: 5,
    customer: {
      name: "Emily Wilson",
      email: "emily@example.com",
      avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=5",
    },
    amount: "$890.00",
    status: "completed",
    date: "2023-11-10",
    items: 9,
  },
];

export const RecentSales: React.FC = () => {
  const renderCell = (item: any, columnKey: React.Key) => {
    const cellValue = item[columnKey as keyof typeof item];

    switch (columnKey) {
      case "customer":
        return (
          <User
            name={item.customer.name}
            description={item.customer.email}
            avatarProps={{
              src: item.customer.avatar,
            }}
          />
        );
      case "status":
        return (
          <Chip
            color={statusColorMap[item.status]}
            size="sm"
            variant="flat"
          >
            {item.status}
          </Chip>
        );
      case "actions":
        return (
          <div className="flex items-center gap-2">
            <Tooltip content="View details">
              <Button isIconOnly size="sm" variant="light">
                <Icon icon="lucide:eye" className="text-lg" />
              </Button>
            </Tooltip>
            <Tooltip content="Edit">
              <Button isIconOnly size="sm" variant="light">
                <Icon icon="lucide:edit" className="text-lg" />
              </Button>
            </Tooltip>
          </div>
        );
      default:
        return cellValue;
    }
  };

  return (
    <Table removeWrapper aria-label="Recent sales table">
      <TableHeader>
        <TableColumn>CUSTOMER</TableColumn>
        <TableColumn>AMOUNT</TableColumn>
        <TableColumn>ITEMS</TableColumn>
        <TableColumn>STATUS</TableColumn>
        <TableColumn>DATE</TableColumn>
        <TableColumn>ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
        {salesData.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{renderCell(item, "customer")}</TableCell>
            <TableCell>{item.amount}</TableCell>
            <TableCell>{item.items}</TableCell>
            <TableCell>{renderCell(item, "status")}</TableCell>
            <TableCell>{item.date}</TableCell>
            <TableCell>{renderCell(item, "actions")}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};