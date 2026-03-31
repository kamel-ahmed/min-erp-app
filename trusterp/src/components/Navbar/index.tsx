import { useEffect, useRef, useState, type FC } from 'react'
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/dropdown'
import { Popover, PopoverTrigger, PopoverContent } from '@heroui/popover'
import { Input } from '@heroui/input'
import { Icon } from '@iconify/react'
import { ThemeSwitcher } from '@/utils/ThemeSwitcher'
import { Button } from '@heroui/button'
import { Avatar } from '@heroui/avatar'
import { useFrappeAuth } from 'frappe-react-sdk'
import LanguageSwitcher from '@/utils/LanguageSwitcher'

const Navbar: FC = () => {
  // Recent paths state
  const [recentPaths, setRecentPaths] = useState([
    { path: '/dashboard', name: 'Dashboard', icon: 'lucide:layout-dashboard' },
    {
      path: '/sales/recent',
      name: 'Recent Sales',
      icon: 'lucide:shopping-cart',
    },
    {
      path: '/inventory/low-stock',
      name: 'Low Stock Items',
      icon: 'lucide:package',
    },
    { path: '/customers/new', name: 'New Customers', icon: 'lucide:users' },
    {
      path: '/reports/monthly',
      name: 'Monthly Reports',
      icon: 'lucide:bar-chart',
    },
  ])

  // Search state
  const { currentUser, logout } = useFrappeAuth()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLInputElement | null>(null)
  const handleLogOut = async () => {
    await logout()
    location.href = '/login'
  }

  useEffect(() => {
    const handleSearch = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.code === 'KeyG') {
        console.log(e)
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleSearch)
    return () => document.removeEventListener('keydown', handleSearch)
  }, [])

  return (
    <header className="sticky h-16 bg-content1 flex items-center justify-between px-5 rounded-md">
      <div className="flex items-center gap-4 w-full max-w-md">
        <Popover
          isOpen={isSearchOpen}
          onOpenChange={setIsSearchOpen}
          placement="bottom-start"
        >
          <PopoverTrigger>
            <Input
              ref={searchRef}
              placeholder="Search..."
              startContent={
                <Icon icon="lucide:search" className="text-default-400" />
              }
              size="sm"
              className="max-w-xs"
              value={searchQuery}
              onValueChange={setSearchQuery}
              onFocus={() => setIsSearchOpen(true)}
            />
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0">
            <div className="p-2">
              <p className="text-xs text-default-500 p-2">Recent Searches</p>
              <div className="space-y-1">
                {recentPaths.map((item, index) => (
                  <Button
                    key={index}
                    variant="flat"
                    className="w-full justify-start"
                    startContent={
                      <Icon icon={item.icon} className="text-default-500" />
                    }
                    onPress={() => {
                      setSearchQuery(item.name)
                      setIsSearchOpen(false)
                    }}
                  >
                    {item.name}
                  </Button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <ThemeSwitcher />
        <Button isIconOnly variant="light" aria-label="Notifications">
          <Icon icon="lucide:bell" className="text-lg" />
        </Button>
        <Button isIconOnly variant="light" aria-label="Messages">
          <Icon icon="lucide:mail" className="text-lg" />
        </Button>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              size="sm"
              isBordered
              className="cursor-pointer"
              name={currentUser ?? 'Guest'}
              color="primary"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="User Actions">
            <DropdownItem
              key="profile"
              startContent={<Icon icon="lucide:user" />}
            >
              Profile
            </DropdownItem>
            <DropdownItem
              key="settings"
              startContent={<Icon icon="lucide:settings" />}
            >
              Settings
            </DropdownItem>
            <DropdownItem
              key="help"
              startContent={<Icon icon="lucide:help-circle" />}
            >
              Help & Feedback
            </DropdownItem>
            <DropdownItem
              key="logout"
              color="danger"
              startContent={<Icon icon="lucide:log-out" />}
              onPress={handleLogOut}
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    </header>
  )
}
export default Navbar
