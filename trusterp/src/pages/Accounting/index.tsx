import { useLocation, useParams } from 'react-router'
import { useEffect, useState } from 'react'
import { Breadcrumbs, BreadcrumbItem } from '@heroui/breadcrumbs'
import { capitalize } from '@/utils'
const Accounting = () => {
  const { child } = useParams()
  const { pathname } = useLocation()
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const parent = capitalize(pathname.split('/')[1])
  useEffect(() => {
    if (!child) return

    const fetchData = async () => {
      setLoading(true)
      try {
        const rows = await frappe.db.get_list(child, {
          fields: ['*'],
          limit: 10,
        })
        setData(rows)
      } catch (err) {
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [child])

  if (!child) return <div>No section selected</div>
  if (loading) return <div>Loading {child}…</div>
  if (!data.length) return <div>No data for {child}</div>

  return (
    <div>
      <Breadcrumbs>
        <BreadcrumbItem isDisabled>{__(parent)}</BreadcrumbItem>
        <BreadcrumbItem>{__(child)}</BreadcrumbItem>
      </Breadcrumbs>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}

export default Accounting
