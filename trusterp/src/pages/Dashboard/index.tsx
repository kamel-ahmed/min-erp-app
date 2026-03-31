import React from 'react'
import { Card, CardBody, CardHeader } from '@heroui/card'
import { Icon } from '@iconify/react'
import { SalesChart } from '@/components/Charts/SalesChart'
import { RecentSales } from '@/components/Charts/RecentSales'
import { Button } from '@heroui/button'
import { Progress } from '@heroui/progress'
const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex gap-2">
          <Button
            variant="flat"
            color="default"
            startContent={<Icon icon="lucide:calendar" />}
          >
            Last 30 Days
          </Button>
          <Button color="primary">
            <Icon icon="lucide:download" className="mr-1" /> Export
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Sales"
          value="$24,780"
          change="+12.5%"
          isPositive={true}
          icon="lucide:dollar-sign"
          color="primary"
        />
        <MetricCard
          title="New Customers"
          value="120"
          change="+8.2%"
          isPositive={true}
          icon="lucide:users"
          color="secondary"
        />
        <MetricCard
          title="Inventory Value"
          value="$87,240"
          change="-2.4%"
          isPositive={false}
          icon="lucide:package"
          color="warning"
        />
        <MetricCard
          title="Open Orders"
          value="35"
          change="+5.1%"
          isPositive={true}
          icon="lucide:shopping-cart"
          color="success"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex justify-between">
            <h3 className="text-lg font-semibold">Sales Overview</h3>
            <Button variant="light" color="default">
              View Details
            </Button>
          </CardHeader>
          <CardBody>
            <SalesChart />
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="flex justify-between">
            <h3 className="text-lg font-semibold">Top Products</h3>
            <Button variant="light" color="default">
              View All
            </Button>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <ProductItem
                name="Laptop Pro X1"
                category="Electronics"
                sales={142}
                percentage={65}
              />
              <ProductItem
                name="Wireless Earbuds"
                category="Audio"
                sales={98}
                percentage={45}
              />
              <ProductItem
                name="Smart Watch V3"
                category="Wearables"
                sales={87}
                percentage={40}
              />
              <ProductItem
                name="HD Monitor 27"
                category="Displays"
                sales={76}
                percentage={35}
              />
              <ProductItem
                name="Bluetooth Speaker"
                category="Audio"
                sales={65}
                percentage={30}
              />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Recent Sales */}
      <Card>
        <CardHeader className="flex justify-between">
          <h3 className="text-lg font-semibold">Recent Sales</h3>
          <Button variant="light" color="default">
            View All Sales
          </Button>
        </CardHeader>
        <CardBody>
          <RecentSales />
        </CardBody>
      </Card>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  change: string
  isPositive: boolean
  icon: string
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive,
  icon,
  color,
}) => {
  return (
    <Card>
      <CardBody>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-default-500 text-sm">{title}</p>
            <h3 className="text-2xl font-semibold mt-1">{value}</h3>
            <div className="flex items-center mt-2">
              <Icon
                icon={
                  isPositive ? 'lucide:trending-up' : 'lucide:trending-down'
                }
                className={`mr-1 ${
                  isPositive ? 'text-success' : 'text-danger'
                }`}
              />
              <span
                className={`text-xs font-medium ${
                  isPositive ? 'text-success' : 'text-danger'
                }`}
              >
                {change} from last month
              </span>
            </div>
          </div>
          <div className={`bg-${color}-100 p-3 rounded-lg`}>
            <Icon icon={icon} className={`text-${color} text-xl`} />
          </div>
        </div>
      </CardBody>
    </Card>
  )
}

interface ProductItemProps {
  name: string
  category: string
  sales: number
  percentage: number
}

const ProductItem: React.FC<ProductItemProps> = ({
  name,
  category,
  sales,
  percentage,
}) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-default-500 text-xs">{category}</p>
        </div>
        <p className="font-medium">{sales} sold</p>
      </div>
      <Progress
        aria-label="Product sales"
        value={percentage}
        color="primary"
        className="mt-1"
      />
    </div>
  )
}

export default Dashboard
