import React from 'react'
import { Card, CardBody, CardHeader } from '@heroui/card'
import { Icon } from '@iconify/react'
import { RecentSales } from '@/components/Charts/RecentSales'

import { Tab, Tabs } from '@heroui/tabs'
import { Button } from '@heroui/button'
import { Input } from '@heroui/input'
import { Chip } from '@heroui/chip'
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/popover'
import { Checkbox, CheckboxGroup } from '@heroui/checkbox'
// Expanded sales data with more fields for filtering
const salesData = [
  {
    id: 1,
    customer: {
      name: 'Tony Reichert',
      email: 'tony@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=1',
    },
    amount: 450.0,
    status: 'completed',
    date: '2023-11-14',
    items: 5,
    paymentMethod: 'credit_card',
    region: 'North America',
  },
  {
    id: 2,
    customer: {
      name: 'Zoey Lang',
      email: 'zoey@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=2',
    },
    amount: 320.0,
    status: 'processing',
    date: '2023-11-13',
    items: 3,
    paymentMethod: 'paypal',
    region: 'Europe',
  },
  {
    id: 3,
    customer: {
      name: 'Jane Fisher',
      email: 'jane@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=3',
    },
    amount: 675.0,
    status: 'completed',
    date: '2023-11-12',
    items: 7,
    paymentMethod: 'bank_transfer',
    region: 'Asia',
  },
  {
    id: 4,
    customer: {
      name: 'William Howard',
      email: 'william@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=4',
    },
    amount: 180.0,
    status: 'cancelled',
    date: '2023-11-11',
    items: 2,
    paymentMethod: 'credit_card',
    region: 'North America',
  },
  {
    id: 5,
    customer: {
      name: 'Emily Wilson',
      email: 'emily@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=5',
    },
    amount: 890.0,
    status: 'completed',
    date: '2023-11-10',
    items: 9,
    paymentMethod: 'paypal',
    region: 'Europe',
  },
  {
    id: 6,
    customer: {
      name: 'Michael Brown',
      email: 'michael@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=6',
    },
    amount: 540.0,
    status: 'processing',
    date: '2023-11-09',
    items: 4,
    paymentMethod: 'credit_card',
    region: 'North America',
  },
  {
    id: 7,
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=7',
    },
    amount: 1250.0,
    status: 'completed',
    date: '2023-11-08',
    items: 12,
    paymentMethod: 'bank_transfer',
    region: 'Asia',
  },
  {
    id: 8,
    customer: {
      name: 'David Lee',
      email: 'david@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=8',
    },
    amount: 780.0,
    status: 'cancelled',
    date: '2023-11-07',
    items: 6,
    paymentMethod: 'paypal',
    region: 'Europe',
  },
  {
    id: 9,
    customer: {
      name: 'Lisa Wang',
      email: 'lisa@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=9',
    },
    amount: 320.0,
    status: 'completed',
    date: '2023-11-06',
    items: 3,
    paymentMethod: 'credit_card',
    region: 'Asia',
  },
  {
    id: 10,
    customer: {
      name: 'Robert Garcia',
      email: 'robert@example.com',
      avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=10',
    },
    amount: 950.0,
    status: 'processing',
    date: '2023-11-05',
    items: 8,
    paymentMethod: 'bank_transfer',
    region: 'North America',
  },
]

const Sales: React.FC = () => {
  const [selected, setSelected] = React.useState('all')
  const [searchQuery, setSearchQuery] = React.useState('')

  // Filter states
  const [statusFilters, setStatusFilters] = React.useState<string[]>([])
  const [paymentMethodFilters, setPaymentMethodFilters] = React.useState<
    string[]
  >([])
  const [regionFilters, setRegionFilters] = React.useState<string[]>([])
  const [minAmount, setMinAmount] = React.useState('')
  const [maxAmount, setMaxAmount] = React.useState('')

  // Active filters count for UI
  const activeFiltersCount =
    statusFilters.length +
    paymentMethodFilters.length +
    regionFilters.length +
    (minAmount ? 1 : 0) +
    (maxAmount ? 1 : 0)

  // Apply filters to data
  const filteredSales = salesData.filter((sale) => {
    // Status tab filter
    if (selected !== 'all' && sale.status !== selected) {
      return false
    }

    // Search query filter
    if (
      searchQuery &&
      !sale.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false
    }

    // Status filter
    if (statusFilters.length > 0 && !statusFilters.includes(sale.status)) {
      return false
    }

    // Payment method filter
    if (
      paymentMethodFilters.length > 0 &&
      !paymentMethodFilters.includes(sale.paymentMethod)
    ) {
      return false
    }

    // Region filter
    if (regionFilters.length > 0 && !regionFilters.includes(sale.region)) {
      return false
    }

    // Amount range filter
    if (minAmount && sale.amount < parseFloat(minAmount)) {
      return false
    }

    if (maxAmount && sale.amount > parseFloat(maxAmount)) {
      return false
    }

    return true
  })

  // Clear all filters
  const clearAllFilters = () => {
    setStatusFilters([])
    setPaymentMethodFilters([])
    setRegionFilters([])
    setMinAmount('')
    setMaxAmount('')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Sales</h1>
        <div className="flex gap-2">
          <Button color="primary" startContent={<Icon icon="lucide:plus" />}>
            New Sale
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold">Sales Transactions</h3>
            <p className="text-default-500 text-sm">
              Manage and track all your sales transactions
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              placeholder="Search sales..."
              startContent={
                <Icon icon="lucide:search" className="text-default-400" />
              }
              size="sm"
              className="w-full sm:w-auto"
              value={searchQuery}
              onValueChange={setSearchQuery}
            />

            {/* Filter Popover */}
            <Popover placement="bottom-end">
              <PopoverTrigger>
                <Button
                  variant="flat"
                  endContent={
                    <>
                      <Icon icon="lucide:chevron-down" className="text-sm" />
                      {activeFiltersCount > 0 && (
                        <Chip size="sm" color="primary" className="ml-1">
                          {activeFiltersCount}
                        </Chip>
                      )}
                    </>
                  }
                  size="sm"
                >
                  Filter
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-medium font-semibold">Filters</h4>
                    {activeFiltersCount > 0 && (
                      <Button
                        size="sm"
                        variant="light"
                        onPress={clearAllFilters}
                      >
                        Clear All
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {/* Status Filter */}
                    <div>
                      <h5 className="text-sm font-medium mb-2">Status</h5>
                      <CheckboxGroup
                        orientation="horizontal"
                        value={statusFilters}
                        onValueChange={setStatusFilters as any}
                      >
                        <Checkbox value="completed">Completed</Checkbox>
                        <Checkbox value="processing">Processing</Checkbox>
                        <Checkbox value="cancelled">Cancelled</Checkbox>
                      </CheckboxGroup>
                    </div>

                    {/* Payment Method Filter */}
                    <div>
                      <h5 className="text-sm font-medium mb-2">
                        Payment Method
                      </h5>
                      <CheckboxGroup
                        orientation="horizontal"
                        value={paymentMethodFilters}
                        onValueChange={setPaymentMethodFilters as any}
                      >
                        <Checkbox value="credit_card">Credit Card</Checkbox>
                        <Checkbox value="paypal">PayPal</Checkbox>
                        <Checkbox value="bank_transfer">Bank Transfer</Checkbox>
                      </CheckboxGroup>
                    </div>

                    {/* Region Filter */}
                    <div>
                      <h5 className="text-sm font-medium mb-2">Region</h5>
                      <CheckboxGroup
                        orientation="horizontal"
                        value={regionFilters}
                        onValueChange={setRegionFilters as any}
                      >
                        <Checkbox value="North America">North America</Checkbox>
                        <Checkbox value="Europe">Europe</Checkbox>
                        <Checkbox value="Asia">Asia</Checkbox>
                      </CheckboxGroup>
                    </div>

                    {/* Amount Range Filter */}
                    <div>
                      <h5 className="text-sm font-medium mb-2">Amount Range</h5>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Min"
                          startContent="$"
                          size="sm"
                          type="number"
                          value={minAmount}
                          onValueChange={setMinAmount}
                        />
                        <Input
                          placeholder="Max"
                          startContent="$"
                          size="sm"
                          type="number"
                          value={maxAmount}
                          onValueChange={setMaxAmount}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button size="sm" variant="flat" onPress={clearAllFilters}>
                      Reset
                    </Button>
                    <Button size="sm" color="primary">
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Button
              variant="flat"
              startContent={<Icon icon="lucide:download" />}
              size="sm"
            >
              Export
            </Button>
          </div>
        </CardHeader>
        <CardBody>
          <Tabs
            aria-label="Sales tabs"
            selectedKey={selected}
            onSelectionChange={setSelected as any}
            className="mb-4"
          >
            <Tab key="all" title="All Sales" />
            <Tab key="completed" title="Completed" />
            <Tab key="processing" title="Processing" />
            <Tab key="cancelled" title="Cancelled" />
          </Tabs>

          {/* Active Filters Display */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {statusFilters.map((filter) => (
                <Chip
                  key={`status-${filter}`}
                  onClose={() =>
                    setStatusFilters(statusFilters.filter((f) => f !== filter))
                  }
                  variant="flat"
                  size="sm"
                >
                  Status: {filter}
                </Chip>
              ))}

              {paymentMethodFilters.map((filter) => (
                <Chip
                  key={`payment-${filter}`}
                  onClose={() =>
                    setPaymentMethodFilters(
                      paymentMethodFilters.filter((f) => f !== filter)
                    )
                  }
                  variant="flat"
                  size="sm"
                >
                  Payment: {filter.replace('_', ' ')}
                </Chip>
              ))}

              {regionFilters.map((filter) => (
                <Chip
                  key={`region-${filter}`}
                  onClose={() =>
                    setRegionFilters(regionFilters.filter((f) => f !== filter))
                  }
                  variant="flat"
                  size="sm"
                >
                  Region: {filter}
                </Chip>
              ))}

              {minAmount && (
                <Chip onClose={() => setMinAmount('')} variant="flat" size="sm">
                  Min: ${minAmount}
                </Chip>
              )}

              {maxAmount && (
                <Chip onClose={() => setMaxAmount('')} variant="flat" size="sm">
                  Max: ${maxAmount}
                </Chip>
              )}

              <Button
                size="sm"
                variant="light"
                onPress={clearAllFilters}
                className="h-7"
              >
                Clear All
              </Button>
            </div>
          )}

          {/* Results count */}
          <div className="text-sm text-default-500 mb-4">
            Showing {filteredSales.length} of {salesData.length} sales
          </div>

          {/* Enhanced RecentSales with filteredSales data */}
          <EnhancedSalesTable data={filteredSales} />
        </CardBody>
      </Card>
    </div>
  )
}

// Enhanced sales table component that accepts data prop
const EnhancedSalesTable = ({ data }) => {
  const statusColorMap = {
    completed: 'success',
    processing: 'warning',
    cancelled: 'danger',
  }

  const paymentMethodNames = {
    credit_card: 'Credit Card',
    paypal: 'PayPal',
    bank_transfer: 'Bank Transfer',
  }

  const renderCell = (item, columnKey) => {
    switch (columnKey) {
      case 'customer':
        return (
          <div className="flex items-center gap-3">
            <img
              src={item.customer.avatar}
              alt={item.customer.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="font-medium">{item.customer.name}</p>
              <p className="text-default-500 text-xs">{item.customer.email}</p>
            </div>
          </div>
        )
      case 'amount':
        return `$${item.amount.toFixed(2)}`
      case 'status':
        return (
          <Chip color={statusColorMap[item.status]} size="sm" variant="flat">
            {item.status}
          </Chip>
        )
      case 'paymentMethod':
        return paymentMethodNames[item.paymentMethod]
      case 'actions':
        return (
          <div className="flex items-center gap-2">
            <Button isIconOnly size="sm" variant="light">
              <Icon icon="lucide:eye" className="text-lg" />
            </Button>
            <Button isIconOnly size="sm" variant="light">
              <Icon icon="lucide:edit" className="text-lg" />
            </Button>
          </div>
        )
      default:
        return item[columnKey]
    }
  }

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-divider">
          <th className="py-3 px-2 text-left">CUSTOMER</th>
          <th className="py-3 px-2 text-left">AMOUNT</th>
          <th className="py-3 px-2 text-left">ITEMS</th>
          <th className="py-3 px-2 text-left">STATUS</th>
          <th className="py-3 px-2 text-left">PAYMENT</th>
          <th className="py-3 px-2 text-left">REGION</th>
          <th className="py-3 px-2 text-left">DATE</th>
          <th className="py-3 px-2 text-left">ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={8} className="py-8 text-center text-default-500">
              No sales match your filters
            </td>
          </tr>
        ) : (
          data.map((item) => (
            <tr key={item.id} className="border-b border-divider">
              <td className="py-4 px-2">{renderCell(item, 'customer')}</td>
              <td className="py-4 px-2">{renderCell(item, 'amount')}</td>
              <td className="py-4 px-2">{item.items}</td>
              <td className="py-4 px-2">{renderCell(item, 'status')}</td>
              <td className="py-4 px-2">{renderCell(item, 'paymentMethod')}</td>
              <td className="py-4 px-2">{item.region}</td>
              <td className="py-4 px-2">{item.date}</td>
              <td className="py-4 px-2">{renderCell(item, 'actions')}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default Sales
