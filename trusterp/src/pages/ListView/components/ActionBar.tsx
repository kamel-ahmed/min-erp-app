import { Button } from '@heroui/button'
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/dropdown'
import { useNavigate } from 'react-router'

interface ActionBarProps {
  parent: string
  doc: Record<string, any>
  metaData: Record<string, any> | null
  setDoc: (doc: any) => void
  customButtons?: {
    label: string
    color?: 'default' | 'primary' | 'secondary' | 'danger'
    onClick: () => void
  }[]
}

const ActionBar = ({
  parent,
  doc,
  metaData,
  setDoc,
  customButtons = [],
}: ActionBarProps) => {
  const navigate = useNavigate()

  const getPrimaryActions = () => {
    if (!doc) return []

    if (doc.docstatus === 0) {
      return ['Save', ...(metaData?.docs[0].is_submittable ? ['Submit'] : [])]
    }
    if (doc.docstatus === 1) {
      return ['Cancel', 'Amend']
    }
    if (doc.docstatus === 2) {
      return ['Amend']
    }
    return []
  }

  const getMenuActions = () => [
    { key: 'rename', label: 'Rename' },
    { key: 'duplicate', label: 'Duplicate' },
    { key: 'reload', label: 'Reload', color: 'secondary' },
    { key: 'delete', label: 'Delete', color: 'danger' },
  ]

  const handlePrimary = async (action: string) => {
    if (action === 'Save') {
      const res = await frappe.call('frappe.client.save', { doc })
      if (res?.message) setDoc(res.message)
    }
    if (action === 'Submit') {
      const res = await frappe.call('frappe.client.submit', { doc })
      if (res?.message) setDoc(res.message)
    }
    if (action === 'Cancel') {
      const res = await frappe.call('frappe.client.cancel', {
        doctype: parent,
        name: doc.name,
      })
      if (res?.message) setDoc(res.message)
    }
    if (action === 'Amend') {
      const copy = {
        ...doc,
        name: undefined,
        docstatus: 0,
        amended_from: doc.name,
      }
      const res = await frappe.call('frappe.client.insert', { doc: copy })
      if (res?.message) navigate(`/${parent}/${res.message.name}`)
    }
  }

  const handleMenu = async (key: string) => {
    if (key === 'delete') {
      await frappe.call('frappe.client.delete', {
        doctype: parent,
        name: doc.name,
      })
      navigate(`/${parent}`)
    }
    if (key === 'duplicate') {
      const copy = { ...doc, name: undefined, docstatus: 0 }
      const res = await frappe.call('frappe.client.insert', { doc: copy })
      if (res?.message) navigate(`/${parent}/${res.message.name}`)
    }
    if (key === 'reload') {
      const fresh = await frappe.db.get_doc(parent, doc.name)
      setDoc(fresh)
    }
    if (key === 'rename') {
      console.log('TODO: implement rename dialog')
    }
  }

  const handlePrint = (format: string) => {
    window.open(
      `/printview?doctype=${parent}&name=${doc.name}&format=${format}`,
      '_blank'
    )
  }

  const handleWorkflow = async (wf: any) => {
    const res = await frappe.call('frappe.model.workflow.apply_workflow', {
      doc,
      action: wf.action,
    })
    if (res?.message) setDoc(res.message)
  }

  return (
    <div className="flex gap-2 items-center">
      {/* Primary actions */}
      {getPrimaryActions().map((action) => (
        <Button
          key={action}
          color="primary"
          onPress={() => handlePrimary(action)}
          disabled={
            action === 'Submit' && (!doc?.name || doc.name.startsWith('new'))
          }
        >
          {action}
        </Button>
      ))}

      {/* Print dropdown */}
      {metaData?.print_formats?.length > 0 && (
        <Dropdown>
          <DropdownTrigger>
            <Button variant="flat">Print</Button>
          </DropdownTrigger>
          <DropdownMenu>
            {metaData?.print_formats.map((pf: any) => (
              <DropdownItem key={pf.name} onPress={() => handlePrint(pf.name)}>
                {pf.name}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      )}

      {/* Menu dropdown */}
      <Dropdown>
        <DropdownTrigger>
          <Button variant="flat">Menu</Button>
        </DropdownTrigger>
        <DropdownMenu>
          {getMenuActions().map((item) => (
            <DropdownItem key={item.key} color={item.color || 'default'} onPress={() => handleMenu(item.key)}>
              {item.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Dropdown>

      {/* Workflow buttons */}
      {doc.__onload?.workflow_actions?.map((wf: any) => (
        <Button
          key={wf.action}
          onPress={() => handleWorkflow(wf)}
          color="secondary"
        >
          {wf.action}
        </Button>
      ))}

      {/* Custom buttons */}
      {customButtons.map((btn) => (
        <Button
          key={btn.label}
          onPress={btn.onClick}
          color={btn.color || 'default'}
        >
          {btn.label}
        </Button>
      ))}
    </div>
  )
}

export default ActionBar
