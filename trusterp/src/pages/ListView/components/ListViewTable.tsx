// import { columns, statusOptions, users, VerticalDotsIcon } from '@/_data/mock'
// import { Button } from '@heroui/button'
// import { Chip, type ChipProps } from '@heroui/chip'
// import {
//   Dropdown,
//   DropdownItem,
//   DropdownMenu,
//   DropdownTrigger,
// } from '@heroui/dropdown'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableColumn,
//   TableHeader,
//   TableRow,
//   type Selection,
//   type SortDescriptor,
// } from '@heroui/table'
// import {
//   useCallback,
//   useMemo,
//   useState,
//   type ChangeEvent,
//   type Key,
// } from 'react'
// import TopTableContent from './TopTableContent'
// import BottomTableContent from './BottomTableContent'
// import { User } from '@heroui/user'
// import { useNavigate } from 'react-router'

// const ListViewTable = ({data}: {data: any[]}) => {
//   const statusColorMap: Record<string, ChipProps['color']> = {
//     active: 'success',
//     paused: 'danger',
//     vacation: 'warning',
//   }

//   const INITIAL_VISIBLE_COLUMNS = ['name', 'role', 'status', 'actions']

//   type User = (typeof users)[0]
//   const [filterValue, setFilterValue] = useState('')
//   const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set([]))
//   const [visibleColumns, setVisibleColumns] = useState<Selection>(
//     new Set(INITIAL_VISIBLE_COLUMNS)
//   )
//   const navigator = useNavigate()
//   const [statusFilter, setStatusFilter] = useState<Selection>('all')
//   const [rowsPerPage, setRowsPerPage] = useState(5)
//   const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
//     column: 'age',
//     direction: 'ascending',
//   })

//   const [page, setPage] = useState(1)

//   const hasSearchFilter = Boolean(filterValue)

//   const headerColumns = useMemo(() => {
//     if (visibleColumns === 'all') return columns

//     return columns.filter((column) =>
//       Array.from(visibleColumns).includes(column.uid)
//     )
//   }, [visibleColumns])

//   const filteredItems = useMemo(() => {
//     let filteredUsers = [...users]

//     if (hasSearchFilter) {
//       filteredUsers = filteredUsers.filter((user) =>
//         user.name.toLowerCase().includes(filterValue.toLowerCase())
//       )
//     }
//     if (
//       statusFilter !== 'all' &&
//       Array.from(statusFilter).length !== statusOptions.length
//     ) {
//       filteredUsers = filteredUsers.filter((user) =>
//         Array.from(statusFilter).includes(user.status)
//       )
//     }

//     return filteredUsers
//   }, [users, filterValue, statusFilter])

//   const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1

//   const items = useMemo(() => {
//     const start = (page - 1) * rowsPerPage
//     const end = start + rowsPerPage

//     return filteredItems.slice(start, end)
//   }, [page, filteredItems, rowsPerPage])

//   const sortedItems = useMemo(() => {
//     return [...items].sort((a: User, b: User) => {
//       const first = a[sortDescriptor.column as keyof User] as number
//       const second = b[sortDescriptor.column as keyof User] as number
//       const cmp = first < second ? -1 : first > second ? 1 : 0

//       return sortDescriptor.direction === 'descending' ? -cmp : cmp
//     })
//   }, [sortDescriptor, items])

//   const renderCell = useCallback((user: User, columnKey: Key) => {
//     const cellValue = user[columnKey as keyof User]

//     switch (columnKey) {
//       case 'name':
//         return (
//           <User
//             avatarProps={{ radius: 'lg', src: user.avatar }}
//             description={user.email}
//             name={cellValue}
//           >
//             {user.email}
//           </User>
//         )
//       case 'role':
//         return (
//           <div className="flex flex-col">
//             <p className="text-bold text-small capitalize">{cellValue}</p>
//             <p className="text-bold text-tiny capitalize text-default-400">
//               {user.team}
//             </p>
//           </div>
//         )
//       case 'status':
//         return (
//           <Chip
//             className="capitalize"
//             color={statusColorMap[user.status]}
//             size="sm"
//             variant="flat"
//           >
//             {cellValue}
//           </Chip>
//         )
//       case 'actions':
//         return (
//           <div className="relative flex justify-end items-center gap-2">
//             <Dropdown placement="left-start">
//               <DropdownTrigger>
//                 <Button isIconOnly size="sm" variant="light">
//                   <VerticalDotsIcon className="text-default-300" />
//                 </Button>
//               </DropdownTrigger>
//               <DropdownMenu>
//                 <DropdownItem key="view">View</DropdownItem>
//                 <DropdownItem key="edit">Edit</DropdownItem>
//                 <DropdownItem key="delete">Delete</DropdownItem>
//               </DropdownMenu>
//             </Dropdown>
//           </div>
//         )
//       default:
//         return cellValue
//     }
//   }, [])

//   const onRowsPerPageChange = useCallback(
//     (e: ChangeEvent<HTMLSelectElement>) => {
//       setRowsPerPage(Number(e.target.value))
//       setPage(1)
//     },
//     []
//   )

//   const onSearchChange = useCallback((value?: string) => {
//     if (value) {
//       setFilterValue(value)
//       setPage(1)
//     } else {
//       setFilterValue('')
//     }
//   }, [])

//   const topContent = useMemo(
//     () => (
//       <TopTableContent
//         filterValue={filterValue}
//         visibleColumns={visibleColumns}
//         setVisibleColumns={setVisibleColumns}
//         setFilterValue={setFilterValue}
//         onSearchChange={onSearchChange}
//         setPage={setPage}
//         statusFilter={statusFilter}
//         setStatusFilter={setStatusFilter}
//         onRowsPerPageChange={onRowsPerPageChange}
//       />
//     ),
//     [
//       filterValue,
//       statusFilter,
//       visibleColumns,
//       onSearchChange,
//       onRowsPerPageChange,
//       users.length,
//       hasSearchFilter,
//     ]
//   )

//   const bottomContent = useMemo(
//     () => (
//       <BottomTableContent
//         page={page}
//         setPage={setPage}
//         pages={pages}
//         selectedKeys={selectedKeys}
//         filteredItems={filteredItems}
//       />
//     ),
//     [selectedKeys, items.length, page, pages, hasSearchFilter]
//   )

//   const onRowClick = (k: Key) => {
//     const item = sortedItems.find((item) => item.id.toString() === k)
//     if (!item) return
//     navigator(`${item.name}`)
//   }

//   return (
//     <Table
//       aria-label="Example table with custom cells, pagination and sorting"
//       bottomContent={bottomContent}
//       bottomContentPlacement="outside"
//       classNames={{
//         wrapper: 'h-fit',
//       }}
//       selectedKeys={selectedKeys}
//       selectionMode="multiple"
//       color="secondary"
//       sortDescriptor={sortDescriptor}
//       topContent={topContent}
//       topContentPlacement="outside"
//       onRowAction={onRowClick}
//       onSortChange={setSortDescriptor}
//       onSelectionChange={setSelectedKeys}
//     >
//       <TableHeader columns={headerColumns}>
//         {(column) => (
//           <TableColumn
//             key={column.uid}
//             align={column.uid === 'actions' ? 'center' : 'start'}
//             allowsSorting={column.sortable}
//             allowsResizing
//           >
//             {column.name}
//           </TableColumn>
//         )}
//       </TableHeader>
//       <TableBody emptyContent={'No users found'} items={sortedItems}>
//         {(item) => (
//           <TableRow key={item.id} className="cursor-pointer">
//             {(columnKey) => (
//               <TableCell>{renderCell(item, columnKey)}</TableCell>
//             )}
//           </TableRow>
//         )}
//       </TableBody>
//     </Table>
//   )
// }

// export default ListViewTable

import type { TListField } from '@/types'
import { Button } from '@heroui/button'
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@heroui/dropdown'
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@heroui/table'
import type { Key } from 'react'
import { useNavigate } from 'react-router'

type ListViewTableProps = {
  data: any[]
  meta: any
  list_items: TListField[] | undefined
}

const ListViewTable = ({ data, meta, list_items }: ListViewTableProps) => {
  const navigator = useNavigate()
  const titleField = meta?.title_field || 'name'
  const listFields = meta?.fields?.filter((f: any) => f.in_list_view) || []
  if (list_items?.length) {
    list_items.map((item) =>
      listFields.unshift({
        fieldname: item.field_name,
        label: item.field_label,
      })
    )
  }

  const onRowClick = (k: Key) => {
    const item = data.find((item) => item.name === k)
    if (!item) return
    navigator(`${item.name}`)
  }

  return (
    <Table
      aria-label="Doctype list view"
      selectionMode="multiple"
      classNames={{ wrapper: 'h-fit' }}
      onRowAction={onRowClick}
    >
      <TableHeader>
        <TableColumn key="title">Title</TableColumn>
        {listFields.map((f: any) => (
          <TableColumn key={f.fieldname}>{f.label}</TableColumn>
        ))}
        <TableColumn key="actions" align="center">
          Actions
        </TableColumn>
      </TableHeader>

      <TableBody emptyContent="No records found" items={data}>
        {(item) => {
          return (
            <TableRow key={item.name} className="cursor-pointer">
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-semibold flex items-center gap-2">
                    {item[titleField]}
                  </span>
                  <span className="text-xs text-gray-500">{item.name}</span>
                </div>
              </TableCell>

              {listFields.map((f: any) => (
                <TableCell key={f.fieldname}>
                  {item[f.fieldname] ?? '-'}
                </TableCell>
              ))}

              <TableCell>
                <Dropdown placement="left-start">
                  <DropdownTrigger>
                    <Button isIconOnly size="sm" variant="light">
                      ⋮
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu>
                    <DropdownItem key="view">View</DropdownItem>
                    <DropdownItem key="edit">Edit</DropdownItem>
                    <DropdownItem key="delete" className="text-danger">
                      Delete
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </TableCell>
            </TableRow>
          )
        }}
      </TableBody>
    </Table>
  )
}

export default ListViewTable
