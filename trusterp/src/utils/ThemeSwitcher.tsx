import React from 'react'
import { Tooltip } from '@heroui/tooltip'
import { Icon } from '@iconify/react'
import { useTheme } from '@heroui/use-theme'
import { Switch } from '@heroui/switch'

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <Tooltip
      content={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      placement="bottom"
    >
      <div className="flex items-center">
        <Switch
          isSelected={isDark}
          onValueChange={handleToggle}
          size="sm"
          color="secondary"
          startContent={<Icon icon="lucide:sun" />}
          endContent={<Icon icon="lucide:moon" />}
        />
      </div>
    </Tooltip>
  )
}
