import { BreadcrumbItem, Breadcrumbs } from '@heroui/breadcrumbs'
import { useNavigate, useParams } from 'react-router'
import ListViewTable from './components/ListViewTable'
import { useEffect, useState, useCallback } from 'react'
import { Spinner } from '@heroui/spinner'
import DoctypeForm from './components/DoctypeForm'
import { useAppSelector } from '@/app/hooks'
import { Button } from '@heroui/button'
import ActionBar from './components/ActionBar'

const ListView = () => {
  const { parent, child } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [metaData, setMetaData] = useState<Record<string, any> | null>(null)
  const [data, setData] = useState<any[]>([])
  const [doc, setDoc] = useState<Record<string, any> | null>(null)
  const navigate = useNavigate()

  const list_items = useAppSelector((state) => {
    const items = state.sidemenu.items
    if (!parent) return []

    const topLevel = items.find((item) => item.target_doctype === parent)

    if (topLevel) {
      if (!topLevel.is_parent) {
        return topLevel.list_fields || []
      }
      return []
    }

    for (const item of items) {
      if (item.is_parent && item.children) {
        const childMatch = item.children.find(
          (child) => child.target_doctype === parent
        )
        if (childMatch) {
          return childMatch.list_fields || []
        }
      }
    }

    return []
  })

  const fetchData = useCallback(async () => {
    if (!parent) return
    setIsLoading(true)
    try {
      // Always load doctype meta
      const metaDataRes = await frappe.call(
        'frappe.desk.form.load.getdoctype',
        { doctype: parent }
      )
      setMetaData(metaDataRes)

      if (child) {
        // Fetch single document
        const docRes = await frappe.db.get_doc(parent, child)
        setDoc(docRes)
      } else {
        // Fetch list of documents
        const listData = await frappe.db.get_list(parent, {
          fields: ['*'],
          limit: 10,
        })
        setData(listData)
      }
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setIsLoading(false)
    }
  }, [parent, child])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <div className="flex flex-col gap-4 h-full w-full p-5">
      {/* Breadcrumbs */}
      <div className="flex w-full justify-between items-center">
        <Breadcrumbs>
          <BreadcrumbItem
            isDisabled={!child}
            onPress={() => navigate(`/${parent!}`)}
          >
            {parent}
          </BreadcrumbItem>
          {child && <BreadcrumbItem>{child}</BreadcrumbItem>}
        </Breadcrumbs>

        {child && doc ? (
          <ActionBar
            parent={parent!}
            doc={doc}
            metaData={metaData}
            setDoc={setDoc}
            customButtons={[
              {
                label: 'Export CSV',
                color: 'primary',
                onClick: () => console.log('Exporting…'),
              },
            ]}
          />
        ) : (
          parent && (
            <div className="flex gap-2">
              <Button variant="flat" onPress={fetchData} aria-label="Refresh">
                Refresh
              </Button>
              <Button onPress={() => navigate(`/${parent}/new`)}>
                New {parent}
              </Button>
            </div>
          )
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Spinner />
          </div>
        ) : (
          <>
            {parent && !child && (
              <ListViewTable
                list_items={list_items}
                data={data}
                meta={metaData}
              />
            )}
            {parent && child && doc && <DoctypeForm doc={doc} meta={metaData} />}
          </>
        )}
      </div>
    </div>
  )
}

export default ListView
