import { ToastProvider } from '@heroui/toast'
import ModalWrappers from '../components/ModalWrappers'
import { RouterProvider } from 'react-router'
import { router } from '@/router'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from './store'
import { FrappeProvider } from 'frappe-react-sdk'
import { useEffect, useState } from 'react'

const Providers = () => {
  const [loading, setLoading] = useState(false)

  if (loading) return null
  return (
    <FrappeProvider enableSocket={false}>
      <ReduxProvider store={store}>
        <ToastProvider />
        <ModalWrappers />
        <RouterProvider router={router} />
      </ReduxProvider>
    </FrappeProvider>
  )
}

export default Providers
