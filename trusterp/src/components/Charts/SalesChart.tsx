import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", sales: 4000, orders: 240 },
  { month: "Feb", sales: 3000, orders: 198 },
  { month: "Mar", sales: 5000, orders: 305 },
  { month: "Apr", sales: 2780, orders: 189 },
  { month: "May", sales: 1890, orders: 142 },
  { month: "Jun", sales: 2390, orders: 164 },
  { month: "Jul", sales: 3490, orders: 225 },
  { month: "Aug", sales: 4000, orders: 240 },
  { month: "Sep", sales: 2780, orders: 189 },
  { month: "Oct", sales: 1890, orders: 142 },
  { month: "Nov", sales: 2390, orders: 164 },
  { month: "Dec", sales: 3490, orders: 225 },
];

export const SalesChart: React.FC = () => {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="sales"
            stroke="hsl(var(--heroui-primary))"
            fill="hsl(var(--heroui-primary-100))"
            name="Sales ($)"
          />
          <Area
            yAxisId="right"
            type="monotone"
            dataKey="orders"
            stroke="hsl(var(--heroui-secondary))"
            fill="hsl(var(--heroui-secondary-100))"
            name="Orders"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};