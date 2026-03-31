import { Spinner } from '@heroui/spinner'
import { useFrappeAuth } from 'frappe-react-sdk'
import { useEffect, useState } from 'react'
import { emitter } from '@/lib/event-bus'
import Sidemenu from '@/components/Sidemenu'
import Navbar from '@/components/Navbar'
import { Outlet, useHref, useNavigate } from 'react-router'
import useGetTranslations from '@/hooks/useGetTranslations'
import { useAppSelector, useAppDispatch } from '@/app/hooks'
import { HeroUIProvider } from '@heroui/system'
import { setSideMenuItems } from '@/features/sidemenueSlice'

function Layout() {
  const { currentUser, isValidating, isLoading } = useFrappeAuth()
  const [labelMessage, setLabelMessage] = useState<string>('Loading...')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const lang = useAppSelector((state) => state.lang.lang)
  const {
    data: translationsData,
    loading: translationsLoading,
    error: translationsError,
  } = useGetTranslations()

  // Load bundle config
  useEffect(() => {
    const fetchBundleConfig = async () => {
      try {
        setLabelMessage('Getting bundle config...')
        const res = await frappe.call('mini_erp.api.get_config')
        dispatch(setSideMenuItems(res.message.routes))
      } catch (err) {
        console.error('Failed to fetch bundle config', err)
      }
    }

    fetchBundleConfig()
  }, [dispatch])

  // Apply translations
  useEffect(() => {
    if (translationsData) {
      frappe._messages =
        lang === 'en'
          ? translationsData.translations
          : translationsData.ar_translations
      setLabelMessage('Getting things ready...')
    } else if (translationsLoading) {
      setLabelMessage('Loading translations...')
    } else if (translationsError) {
      setLabelMessage('Failed to load translations')
    }
  }, [translationsData, translationsLoading, translationsError, lang])

  // Show auth modal if user is not logged in
  useEffect(() => {
    if (!isValidating && !isLoading && !currentUser) {
      emitter.emit('toggle-auth-modal')
    }
  }, [isValidating, isLoading, currentUser])

  // Loading spinner
  if (isValidating || isLoading || translationsLoading)
    return (
      <div className="flex justify-center min-h-screen">
        <Spinner color="success" label={labelMessage} labelColor="success" />
      </div>
    )

  // Translations failed
  if (translationsError)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        Failed to load translations
      </div>
    )

  // Not logged in
  if (!currentUser) return null

  // Render main layout
  return (
    <HeroUIProvider navigate={navigate} useHref={useHref}>
      <div
        dir={lang === 'en' ? 'ltr' : 'rtl'}
        className="grid md:grid-cols-[auto_1fr] h-screen"
      >
        <div className="h-full">
          <Sidemenu />
        </div>
        <div className="grid grid-rows-[auto_1fr] h-screen">
          <Navbar />
          <Outlet />
        </div>
      </div>
    </HeroUIProvider>
  )
}

export default Layout
