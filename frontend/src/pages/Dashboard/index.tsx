import { Card, CardBody } from "@heroui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableColumn,
} from "@heroui/table";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// SVG icons same as before
const RevenueIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8c-1.333 0-4 0-4 4s2.667 4 4 4 4-2.667 4-4-2.667-4-4-4z"
    />
  </svg>
);
const OrdersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 7h18M3 12h18M3 17h18"
    />
  </svg>
);
const CustomersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 11c1.657 0 3 1.343 3 3v2H5v-2c0-1.657 1.343-3 3-3h8zM12 5c1.657 0 3 1.343 3 3s-1.343 3-3 3-3-1.343-3-3 1.343-3 3-3z"
    />
  </svg>
);

const Dashboard = () => {
  const cards = [
    {
      title: "Revenue",
      icon: <RevenueIcon />,
      color: "from-blue-500 to-blue-400",
      value: "$12,340",
    },
    {
      title: "Orders",
      icon: <OrdersIcon />,
      color: "from-green-500 to-green-400",
      value: "1,230",
    },
    {
      title: "Customers",
      icon: <CustomersIcon />,
      color: "from-purple-500 to-purple-400",
      value: "530",
    },
    {
      title: "Returns",
      icon: <RevenueIcon />,
      color: "from-red-500 to-red-400",
      value: "12",
    },
  ];

  const lineData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 4780 },
    { month: "May", revenue: 5890 },
    { month: "Jun", revenue: 4390 },
    { month: "Jul", revenue: 4490 },
  ];

  const pieData = [
    { name: "Electronics", value: 400 },
    { name: "Clothing", value: 300 },
    { name: "Home", value: 300 },
    { name: "Other", value: 200 },
  ];

  const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];

  const customers = [
    { name: "John Doe", email: "john@example.com", joined: "2025-09-10" },
    { name: "Jane Smith", email: "jane@example.com", joined: "2025-09-12" },
    { name: "Michael Lee", email: "michael@example.com", joined: "2025-09-15" },
  ];

  const sales = [
    { id: "ORD-001", customer: "John Doe", total: "$120", date: "2025-09-20" },
    { id: "ORD-002", customer: "Jane Smith", total: "$75", date: "2025-09-21" },
    {
      id: "ORD-003",
      customer: "Michael Lee",
      total: "$200",
      date: "2025-09-22",
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card
            key={card.title}
            shadow="lg"
            className={`bg-gradient-to-r ${card.color} text-white rounded-xl`}
          >
            <CardBody>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-bold">{card.value}</h3>
                  <p className="opacity-80 text-sm">{card.title}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-full">{card.icon}</div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Revenue Chart & Customers Table */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card shadow="lg" className="rounded-3xl p-4">
          <h2 className="text-lg font-semibold mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card shadow="lg" className="rounded-3xl p-4 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">New Customers</h2>
          <Table removeWrapper>
            <TableHeader>
              <TableColumn>Name</TableColumn>
              <TableColumn>Email</TableColumn>
              <TableColumn>Joined</TableColumn>
            </TableHeader>

            <TableBody>
              {customers.map((c) => (
                <TableRow>
                  <TableCell>{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.joined}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      {/* Pie Chart & Recent Sales Table */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card shadow="lg" className="rounded-3xl p-4">
          <h2 className="text-lg font-semibold mb-4">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card shadow="lg" className="rounded-3xl p-4 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Sales</h2>
          <Table removeWrapper>
            <TableHeader>
                <TableColumn>Order ID</TableColumn>
                <TableColumn>Customer</TableColumn>
                <TableColumn>Total</TableColumn>
                <TableColumn>Date</TableColumn>
            </TableHeader>
            <TableBody>
              {sales.map((s, i) => (
                <TableRow key={i}>
                  <TableCell>{s.id}</TableCell>
                  <TableCell>{s.customer}</TableCell>
                  <TableCell>{s.total}</TableCell>
                  <TableCell>{s.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
