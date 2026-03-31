import { Button } from '@heroui/button'
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@heroui/dropdown'
import { Input } from '@heroui/input'
import { capitalize, ChevronDownIcon, columns, statusOptions, users } from '@/_data/mock'
import { SearchIcon } from '@/ui/Icons'
import { useCallback, type ChangeEvent } from 'react'
import type { Selection } from '@heroui/table'

type Props = {
  filterValue: string
  setFilterValue: React.Dispatch<React.SetStateAction<string>>
  statusFilter: Selection
  setStatusFilter: React.Dispatch<React.SetStateAction<Selection>>
  setPage: React.Dispatch<React.SetStateAction<number>>
  onSearchChange: (value: string) => void
  visibleColumns: Selection
  setVisibleColumns: React.Dispatch<React.SetStateAction<Selection>>
  onRowsPerPageChange: (e: ChangeEvent<HTMLSelectElement>) => void
}

const TopTableContent = ({
  filterValue,
  setFilterValue,
  statusFilter,
  setStatusFilter,
  setPage,
  onSearchChange,
  visibleColumns,
  setVisibleColumns,
  onRowsPerPageChange,
}: Props) => {
  const onClear = useCallback(() => {
    setFilterValue('')
    setPage(1)
  }, [])
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between gap-3 items-end">
        <Input
          isClearable
          className="w-full sm:max-w-[44%]"
          placeholder="Search by name..."
          startContent={<SearchIcon />}
          value={filterValue}
          onClear={() => onClear()}
          onValueChange={onSearchChange}
        />
        <div className="flex gap-3">
          <Dropdown>
            <DropdownTrigger className="hidden sm:flex">
              <Button
                endContent={<ChevronDownIcon className="text-small" />}
                variant="flat"
              >
                Status
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disallowEmptySelection
              aria-label="Table Columns"
              closeOnSelect={false}
              selectedKeys={statusFilter}
              selectionMode="multiple"
              onSelectionChange={setStatusFilter}
            >
              {statusOptions.map((status) => (
                <DropdownItem key={status.uid} className="capitalize">
                  {capitalize(status.name)}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
          <Dropdown placement="bottom-end">
            <DropdownTrigger className="hidden sm:flex">
              <Button
                endContent={<ChevronDownIcon className="text-small" />}
                variant="flat"
              >
                Columns
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disallowEmptySelection
              aria-label="Table Columns"
              closeOnSelect={false}
              selectedKeys={visibleColumns}
              selectionMode="multiple"
              onSelectionChange={setVisibleColumns}
            >
              {columns.map((column) => (
                <DropdownItem key={column.uid} className="capitalize">
                  {capitalize(column.name)}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-small">
          Total {users.length} users
        </span>
        <label className="flex items-center text-default-400 text-small">
          Rows per page:
          <select
            className="bg-transparent outline-solid outline-transparent text-default-400 text-small"
            onChange={onRowsPerPageChange}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </select>
        </label>
      </div>
    </div>
  )
}

export default TopTableContent
