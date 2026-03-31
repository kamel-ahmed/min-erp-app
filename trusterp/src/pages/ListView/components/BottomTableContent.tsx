import { Button } from '@heroui/button'
import { Pagination } from '@heroui/pagination'
import type { Selection } from '@heroui/table'
import { useCallback } from 'react'

interface BottomProps {
  page: number
  setPage: React.Dispatch<React.SetStateAction<number>>
  pages: number
  selectedKeys: Selection
  filteredItems: {
    id: number
    name: string
    role: string
    team: string
    status: string
    age: string
    avatar: string
    email: string
  }[]
}

const BottomTableContent = ({
  page,
  setPage,
  pages,
  selectedKeys,
  filteredItems,
}: BottomProps) => {
  const onNextPage = useCallback(() => {
    if (page < pages) {
      setPage(page + 1)
    }
  }, [page, pages])

  const onPreviousPage = useCallback(() => {
    if (page > 1) {
      setPage(page - 1)
    }
  }, [page])
  return (
    <div className="py-2 px-2 flex justify-between items-center">
      <span className="w-[30%] text-small text-default-400">
        {selectedKeys === 'all'
          ? 'All items selected'
          : `${selectedKeys.size} of ${filteredItems.length} selected`}
      </span>
      <Pagination
        isCompact
        showControls
        showShadow
        color="secondary"
        page={page}
        total={pages}
        onChange={setPage}
        classNames={{
          item: 'cursor-pointer',
          prev: 'cursor-pointer',
          next: 'cursor-pointer',
        }}
      />
      <div className="hidden sm:flex w-[30%] justify-end gap-2">
        <Button
          isDisabled={pages === 1}
          size="sm"
          variant="flat"
          onPress={onPreviousPage}
        >
          Previous
        </Button>
        <Button
          isDisabled={pages === 1}
          size="sm"
          variant="flat"
          onPress={onNextPage}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export default BottomTableContent
