import { useMemo, useState, type FC } from 'react'
import { Button } from '@heroui/button'
import { Icon } from '@iconify/react'
import { useNavigate } from 'react-router'
import { Accordion, AccordionItem } from '@heroui/accordion'
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/popover'
import { useAppSelector } from '@/app/hooks'
import type { TRoutes } from '@/types'

const Sidemenu: FC = () => {
  const [collapsed, onToggleCollapse] = useState(false)
  const navigator = useNavigate()
  const menuItems = useAppSelector((state) => state.sidemenu.items)

  /** Check if a route is active */
  const isActive = (path: string) => {
    const currentPath = window.location.pathname
    return import.meta.env.DEV
      ? currentPath === path
      : currentPath === import.meta.env.VITE_BASE_URL + path
  }

  /** Styles for Accordion */
  const itemClasses = useMemo(() => {
    return {
      base: 'py-0 w-full',
      title: 'font-normal text-medium',
      trigger:
        'px-4 py-0 bg-default/40 data-[hover=true]:opacity-hover rounded-lg h-12 flex items-center cursor-pointer transition-all duration-300 ease-in-out',
      indicator: 'text-medium',
      content: 'text-small p-2 space-y-2',
    }
  }, [collapsed])

  /** Unified navigation handler */
  const handleNavigate = (item: TRoutes, child?: TRoutes) => {
    if (child?.target_doctype) {
      navigator(child.target_doctype)
      return
    }
    navigator(item.target_doctype!)
  }

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } bg-content1 flex flex-col h-full transition-width duration-500`}
    >
      {/* Header */}
      <div className="p-4 flex justify-between items-center">
        {!collapsed ? (
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-md">
              <Icon icon="lucide:infinity" className="text-white text-xl" />
            </div>
            <h1 className="text-xl font-semibold">Mini ERP</h1>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-md mx-auto">
            <Icon icon="lucide:infinity" className="text-white text-xl" />
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) =>
            item.is_parent && !collapsed ? (
              // Parent and expanded
              <Accordion
                className="p-0"
                isCompact
                key={item.route_key}
                itemClasses={itemClasses}
                fullWidth
              >
                <AccordionItem
                  key={item.route_label}
                  title={__(item.route_label)}
                  startContent={
                    item.icon && <Icon icon={item.icon} className="text-lg" />
                  }
                >
                  {item.children.map((child) => (
                    <Button
                      key={child.route_key}
                      variant="flat"
                      color={isActive(child.route_key) ? 'primary' : 'default'}
                      className={`justify-${
                        collapsed ? 'center' : 'start'
                      } w-full ${
                        isActive(child.route_key) ? 'bg-primary-100' : ''
                      }`}
                      startContent={
                        collapsed ? undefined : (
                          <Icon
                            icon={child.icon ?? item.icon}
                            className="text-lg"
                          />
                        )
                      }
                      isIconOnly={collapsed}
                      onPress={() => handleNavigate(item, child)}
                    >
                      {child.route_label}
                    </Button>
                  ))}
                </AccordionItem>
              </Accordion>
            ) : item.children?.length ? (
              // Parent with children (popover)
              <Popover key={item.route_key} placement="right" offset={10}>
                <PopoverTrigger>
                  <Button
                    key={item.route_label}
                    variant="flat"
                    color={isActive(item.route_key) ? 'primary' : 'warning'}
                    className={`justify-${
                      collapsed ? 'center' : 'start'
                    } w-full ${
                      isActive(item.route_key) ? 'bg-primary-100' : ''
                    }`}
                    isIconOnly={collapsed}
                  >
                    {collapsed ? (
                      <Icon icon={item.icon} className="text-lg" />
                    ) : (
                      __(item.route_label)
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[240px] gap-2">
                  {item.children.map((child) => (
                    <Button
                      key={child.route_key}
                      variant="flat"
                      color={isActive(child.route_key) ? 'primary' : 'default'}
                      className={`justify-${
                        collapsed ? 'center' : 'start'
                      } w-full ${
                        isActive(child.route_key) ? 'bg-primary-100' : ''
                      }`}
                      startContent={
                        collapsed ? undefined : (
                          <Icon
                            icon={child.icon ?? item.icon}
                            className="text-lg"
                          />
                        )
                      }
                      isIconOnly={collapsed}
                      onPress={() => handleNavigate(item, child)}
                    >
                      {__(child.route_label)}
                    </Button>
                  ))}
                </PopoverContent>
              </Popover>
            ) : (
              // Single item
              <Button
                key={item.route_key}
                variant="flat"
                color={isActive(item.route_key) ? 'primary' : 'default'}
                className={`justify-${collapsed ? 'center' : 'start'} w-full ${
                  isActive(item.route_key) ? 'bg-primary-100' : ''
                }`}
                startContent={
                  collapsed ? undefined : (
                    <Icon icon={item.icon} className="text-lg" />
                  )
                }
                isIconOnly={collapsed}
                onPress={() => handleNavigate(item)}
              >
                {collapsed ? (
                  <Icon icon={item.icon} className="text-lg" />
                ) : (
                  __(item.route_label)
                )}
              </Button>
            )
          )}
        </div>
      </nav>

      {/* Collapse Button */}
      <div className="p-4 border-t border-divider">
        <Button
          variant="flat"
          color="default"
          className={`${collapsed ? 'justify-center' : 'justify-start'} w-full`}
          startContent={
            collapsed ? undefined : (
              <Icon
                icon={
                  collapsed ? 'lucide:chevron-right' : 'lucide:chevron-left'
                }
                className="text-lg"
              />
            )
          }
          isIconOnly={collapsed}
          onPress={() => onToggleCollapse(!collapsed)}
        >
          {collapsed ? (
            <Icon icon="lucide:chevron-right" className="text-lg" />
          ) : (
            <span>{__('Collapse')}</span>
          )}
        </Button>
      </div>
    </aside>
  )
}
export default Sidemenu
