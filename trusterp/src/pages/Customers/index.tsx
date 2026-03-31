// import React from 'react'
// import {
//   Table,
//   TableHeader,
//   TableColumn,
//   TableBody,
//   TableRow,
//   TableCell,
// } from '@heroui/table'
// import { Icon } from '@iconify/react'
// import { Card, CardBody, CardHeader } from '@heroui/card'
// import { Button } from '@heroui/button'
// import { Input } from '@heroui/input'
// import { Chip } from '@heroui/chip'
// import { User } from '@heroui/user'

// const customersData = [
//   {
//     id: 1,
//     name: 'Tony Reichert',
//     email: 'tony@example.com',
//     phone: '+1 (555) 123-4567',
//     status: 'active',
//     orders: 12,
//     spent: '$2,450.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=1',
//   },
//   {
//     id: 2,
//     name: 'Zoey Lang',
//     email: 'zoey@example.com',
//     phone: '+1 (555) 234-5678',
//     status: 'active',
//     orders: 8,
//     spent: '$1,890.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=2',
//   },
//   {
//     id: 3,
//     name: 'Jane Fisher',
//     email: 'jane@example.com',
//     phone: '+1 (555) 345-6789',
//     status: 'inactive',
//     orders: 5,
//     spent: '$970.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=3',
//   },
//   {
//     id: 4,
//     name: 'William Howard',
//     email: 'william@example.com',
//     phone: '+1 (555) 456-7890',
//     status: 'active',
//     orders: 15,
//     spent: '$3,240.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=4',
//   },
//   {
//     id: 5,
//     name: 'Emily Wilson',
//     email: 'emily@example.com',
//     phone: '+1 (555) 567-8901',
//     status: 'active',
//     orders: 9,
//     spent: '$1,750.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=5',
//   },
//   {
//     id: 6,
//     name: 'Michael Brown',
//     email: 'michael@example.com',
//     phone: '+1 (555) 678-9012',
//     status: 'inactive',
//     orders: 3,
//     spent: '$520.00',
//     avatar: 'https://img.heroui.chat/image/avatar?w=200&h=200&u=6',
//   },
// ]

// const statusColorMap: Record<string, 'success' | 'danger'> = {
//   active: 'success',
//   inactive: 'danger',
// }

// export const Customers: React.FC = () => {
//   const renderCell = (item: any, columnKey: React.Key) => {
//     const cellValue = item[columnKey as keyof typeof item]

//     switch (columnKey) {
//       case 'name':
//         return (
//           <User
//             name={item.name}
//             description={item.email}
//             avatarProps={{
//               src: item.avatar,
//             }}
//           />
//         )
//       case 'status':
//         return (
//           <Chip color={statusColorMap[item.status]} size="sm" variant="flat">
//             {item.status}
//           </Chip>
//         )
//       case 'actions':
//         return (
//           <div className="flex items-center gap-2">
//             <Button size="sm" variant="flat">
//               <Icon icon="lucide:eye" className="text-sm mr-1" /> View
//             </Button>
//             <Button size="sm" variant="flat">
//               <Icon icon="lucide:edit" className="text-sm mr-1" /> Edit
//             </Button>
//           </div>
//         )
//       default:
//         return cellValue
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">Customers</h1>
//         <div className="flex gap-2">
//           <Button color="primary" startContent={<Icon icon="lucide:plus" />}>
//             Add Customer
//           </Button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Card>
//           <CardBody className="flex flex-row items-center gap-4">
//             <div className="bg-primary-100 p-3 rounded-lg">
//               <Icon icon="lucide:users" className="text-primary text-xl" />
//             </div>
//             <div>
//               <p className="text-default-500 text-sm">Total Customers</p>
//               <h3 className="text-2xl font-semibold">248</h3>
//             </div>
//           </CardBody>
//         </Card>
//         <Card>
//           <CardBody className="flex flex-row items-center gap-4">
//             <div className="bg-success-100 p-3 rounded-lg">
//               <Icon icon="lucide:user-check" className="text-success text-xl" />
//             </div>
//             <div>
//               <p className="text-default-500 text-sm">Active Customers</p>
//               <h3 className="text-2xl font-semibold">195</h3>
//             </div>
//           </CardBody>
//         </Card>
//         <Card>
//           <CardBody className="flex flex-row items-center gap-4">
//             <div className="bg-secondary-100 p-3 rounded-lg">
//               <Icon
//                 icon="lucide:trending-up"
//                 className="text-secondary text-xl"
//               />
//             </div>
//             <div>
//               <p className="text-default-500 text-sm">New This Month</p>
//               <h3 className="text-2xl font-semibold">24</h3>
//             </div>
//           </CardBody>
//         </Card>
//       </div>

//       <Card>
//         <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
//           <div className="flex flex-col gap-1">
//             <h3 className="text-lg font-semibold">Customer List</h3>
//             <p className="text-default-500 text-sm">
//               Manage your customer database
//             </p>
//           </div>
//           <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
//             <Input
//               placeholder="Search customers..."
//               startContent={
//                 <Icon icon="lucide:search" className="text-default-400" />
//               }
//               size="sm"
//               className="w-full sm:w-auto"
//             />
//             <Button
//               variant="flat"
//               startContent={<Icon icon="lucide:filter" />}
//               size="sm"
//             >
//               Filter
//             </Button>
//             <Button
//               variant="flat"
//               startContent={<Icon icon="lucide:download" />}
//               size="sm"
//             >
//               Export
//             </Button>
//           </div>
//         </CardHeader>
//         <CardBody>
//           <Table removeWrapper aria-label="Customers table">
//             <TableHeader>
//               <TableColumn>CUSTOMER</TableColumn>
//               <TableColumn>PHONE</TableColumn>
//               <TableColumn>STATUS</TableColumn>
//               <TableColumn>ORDERS</TableColumn>
//               <TableColumn>TOTAL SPENT</TableColumn>
//               <TableColumn>ACTIONS</TableColumn>
//             </TableHeader>
//             <TableBody>
//               {customersData.map((item) => (
//                 <TableRow key={item.id}>
//                   <TableCell>{renderCell(item, 'name')}</TableCell>
//                   <TableCell>{item.phone}</TableCell>
//                   <TableCell>{renderCell(item, 'status')}</TableCell>
//                   <TableCell>{item.orders}</TableCell>
//                   <TableCell>{item.spent}</TableCell>
//                   <TableCell>{renderCell(item, 'actions')}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardBody>
//       </Card>
//     </div>
//   )
// }

// =====================================================================================================================================
// =====================================================================================================================================
// =====================================================================================================================================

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
import { Button } from '@heroui/button'
import { Input } from '@heroui/input'
import { Chip } from '@heroui/chip'
import { User } from '@heroui/user'
import { useFrappeGetDocList } from 'frappe-react-sdk'
import { Link } from 'react-router'


const statusColorMap: Record<string, 'success' | 'danger'> = {
  active: 'success',
  inactive: 'danger',
}

export const Customers: React.FC = () => {
  const renderCell = (item: any, columnKey: React.Key) => {
    const cellValue = item[columnKey as keyof typeof item]

    switch (columnKey) {
      case 'name':
        return (
          <User
            name={item.name}
            description={item.email}
            avatarProps={{
              src: item.avatar,
            }}
          />
        )
      case 'disabled':
        return (
          <Chip color={statusColorMap[item.disabled]} size="sm" variant="flat">
            {item.disabled}
          </Chip>
        )
      case 'actions':
        return (
          <div className="flex items-center gap-2">
            <Link to={`/customers/${item.name}`}>
              <Button size="sm" variant="flat">
                <Icon icon="lucide:eye" className="text-sm mr-1" /> View
              </Button>
            </Link>
            <Button size="sm" variant="flat">
              <Icon icon="lucide:edit" className="text-sm mr-1" /> Edit
            </Button>
          </div>
        )
      default:
        return cellValue
    }
  }
  const { data } = useFrappeGetDocList("Customer", {
    fields: ["*"],
  })
  // console.log("customer data", data);


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Customers</h1>
        <div className="flex gap-2">
          <Button color="primary" startContent={<Icon icon="lucide:plus" />}>
            Add Customer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-primary-100 p-3 rounded-lg">
              <Icon icon="lucide:users" className="text-primary text-xl" />
            </div>
            <div>
              <p className="text-default-500 text-sm">Total Customers</p>
              <h3 className="text-2xl font-semibold">248</h3>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-success-100 p-3 rounded-lg">
              <Icon icon="lucide:user-check" className="text-success text-xl" />
            </div>
            <div>
              <p className="text-default-500 text-sm">Active Customers</p>
              <h3 className="text-2xl font-semibold">195</h3>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="flex flex-row items-center gap-4">
            <div className="bg-secondary-100 p-3 rounded-lg">
              <Icon
                icon="lucide:trending-up"
                className="text-secondary text-xl"
              />
            </div>
            <div>
              <p className="text-default-500 text-sm">New This Month</p>
              <h3 className="text-2xl font-semibold">24</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold">Customer List</h3>
            <p className="text-default-500 text-sm">
              Manage your customer database
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              placeholder="Search customers..."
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
          <Table removeWrapper aria-label="Customers table">
            <TableHeader>
              <TableColumn>CUSTOMER</TableColumn>
              <TableColumn>Status</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody>
              {data ?
                (
                  data.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{renderCell(item, 'name')}</TableCell>
                      <TableCell>{item.disabled ? "disable" : "Enabled"}</TableCell>
                      <TableCell>{renderCell(item, 'actions')}</TableCell>
                    </TableRow>
                  ))
                )
                :

                <TableRow >
                  <TableCell>no data</TableCell>
                  <TableCell>no data</TableCell>
                  <TableCell>no data</TableCell>

                </TableRow>
              }

            </TableBody>
          </Table>
        </CardBody>
      </Card>
    </div>
  )
}
