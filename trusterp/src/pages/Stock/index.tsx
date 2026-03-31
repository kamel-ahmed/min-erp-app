import React from 'react'
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from '@heroui/table'
import { Icon } from '@iconify/react'
import { Card, CardBody, CardHeader } from '@heroui/card'
import { Chip } from '@heroui/chip'
import { Button } from '@heroui/button'
import { Input } from '@heroui/input'
import { Progress } from '@heroui/progress'

const inventoryData = [
  {
    id: 1,
    name: 'Laptop Pro X1',
    category: 'Electronics',
    sku: 'LP-X1-001',
    stock: 24,
    price: '$1,299.00',
    status: 'In Stock',
    stockPercentage: 80,
  },
  {
    id: 2,
    name: 'Wireless Earbuds',
    category: 'Audio',
    sku: 'WE-102',
    stock: 45,
    price: '$89.99',
    status: 'In Stock',
    stockPercentage: 75,
  },
  {
    id: 3,
    name: 'Smart Watch V3',
    category: 'Wearables',
    sku: 'SW-V3-215',
    stock: 12,
    price: '$199.00',
    status: 'Low Stock',
    stockPercentage: 20,
  },
  {
    id: 4,
    name: 'HD Monitor 27',
    category: 'Displays',
    sku: 'MON-27-4K',
    stock: 8,
    price: '$349.99',
    status: 'Low Stock',
    stockPercentage: 15,
  },
  {
    id: 5,
    name: 'Bluetooth Speaker',
    category: 'Audio',
    sku: 'BS-XL-100',
    stock: 0,
    price: '$79.99',
    status: 'Out of Stock',
    stockPercentage: 0,
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    category: 'Peripherals',
    sku: 'KB-MECH-RGB',
    stock: 32,
    price: '$129.99',
    status: 'In Stock',
    stockPercentage: 65,
  },
  {
    id: 7,
    name: 'Gaming Mouse',
    category: 'Peripherals',
    sku: 'MS-GAME-PRO',
    stock: 18,
    price: '$59.99',
    status: 'In Stock',
    stockPercentage: 45,
  },
]

const statusColorMap: Record<string, 'success' | 'warning' | 'danger'> = {
  'In Stock': 'success',
  'Low Stock': 'warning',
  'Out of Stock': 'danger',
}

const Stock: React.FC = () => {
  const renderCell = (item: any, columnKey: React.Key) => {
    const cellValue = item[columnKey as keyof typeof item]

    switch (columnKey) {
      case 'name':
        return (
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-default-500 text-xs">{item.category}</p>
          </div>
        )
      case 'stock':
        return (
          <div>
            <div className="flex justify-between mb-1">
              <span>{item.stock} units</span>
              <span className="text-xs">{item.stockPercentage}%</span>
            </div>
            <Progress
              aria-label="Stock"
              size="sm"
              value={item.stockPercentage}
              color={
                item.stockPercentage > 50
                  ? 'success'
                  : item.stockPercentage > 20
                  ? 'warning'
                  : 'danger'
              }
            />
          </div>
        )
      case 'status':
        return (
          <Chip color={statusColorMap[item.status]} size="sm" variant="flat">
            {item.status}
          </Chip>
        )
      case 'actions':
        return (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="flat">
              <Icon icon="lucide:edit" className="text-sm mr-1" /> Edit
            </Button>
            <Button size="sm" variant="flat" color="danger">
              <Icon icon="lucide:trash" className="text-sm mr-1" /> Delete
            </Button>
          </div>
        )
      default:
        return cellValue
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Inventory</h1>
        <div className="flex gap-2">
          <Button color="primary" startContent={<Icon icon="lucide:plus" />}>
            Add Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-primary-100 p-3 rounded-lg">
              <Icon icon="lucide:package" className="text-primary text-xl" />
            </div>
            <div>
              <p className="text-default-500 text-sm">Total Products</p>
              <h3 className="text-2xl font-semibold">142</h3>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-warning-100 p-3 rounded-lg">
              <Icon
                icon="lucide:alert-triangle"
                className="text-warning text-xl"
              />
            </div>
            <div>
              <p className="text-default-500 text-sm">Low Stock Items</p>
              <h3 className="text-2xl font-semibold">23</h3>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-danger-100 p-3 rounded-lg">
              <Icon icon="lucide:x-circle" className="text-danger text-xl" />
            </div>
            <div>
              <p className="text-default-500 text-sm">Out of Stock</p>
              <h3 className="text-2xl font-semibold">8</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold">Product Inventory</h3>
            <p className="text-default-500 text-sm">
              Manage your product stock and details
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              placeholder="Search products..."
              startContent={
                <Icon icon="lucide:search" className="text-default-400" />
              }
              size="sm"
              className="w-full sm:w-auto"
            />
            <Button
              variant="flat"
              startContent={<Icon icon="lucide:filter" />}
              size="sm"
            >
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          <Table removeWrapper aria-label="Inventory table">
            <TableHeader>
              <TableColumn>PRODUCT</TableColumn>
              <TableColumn>SKU</TableColumn>
              <TableColumn>STOCK</TableColumn>
              <TableColumn>PRICE</TableColumn>
              <TableColumn>STATUS</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody>
              {inventoryData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{renderCell(item, 'name')}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{renderCell(item, 'stock')}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell>{renderCell(item, 'status')}</TableCell>
                  <TableCell>{renderCell(item, 'actions')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>
    </div>
  )
}

export default Stock
