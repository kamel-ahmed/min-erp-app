import { useParams } from 'react-router'
import { useAppSelector } from '@/app/hooks'
import { useState } from 'react'
import { Input } from '@heroui/input'
import { DatePicker } from '@heroui/date-picker'
import { Select, SelectItem } from '@heroui/select'
import { Button } from '@heroui/button'

const DataField = ({ field, value, onChange }) => (
  <Input
    type="text"
    value={value || ''}
    onChange={(e) => onChange(e.target.value)}
    placeholder={field.field_label}
  />
)

const DateField = ({ field, value, onChange }) => (
  <DatePicker
    value={value || ''}
    onChange={(e) => onChange(e.target.value)}
    className="border rounded p-2 w-full"
    label={field.field_label}
  />
)

const DatetimeField = ({ field, value, onChange }) => (
  <Input
    type="datetime-local"
    value={value || ''}
    onChange={(e) => onChange(e.target.value)}
    className="border rounded p-2 w-full"
  />
)

const CheckField = ({ field, value, onChange }) => (
  <Select className="flex items-center gap-2" label={field.field_label}>
    <SelectItem>test</SelectItem>
  </Select>
)

const ButtonField = ({ field }) => (
  <Button
    type="button"
    onPress={() => alert(`${field.field_label} clicked`)}
    className="bg-blue-500 text-white px-3 py-1 rounded"
  >
    {field.field_label}
  </Button>
)

const fieldRenderers: Record<string, any> = {
  Data: DataField,
  Date: DateField,
  Datetime: DatetimeField,
  Check: CheckField,
  Button: ButtonField,
}

const FrappeField = ({ field, value, onChange }) => {
  const Renderer = fieldRenderers[field.field_type]

  if (!Renderer) {
    return (
      <div className="text-gray-500">
        Unsupported field type: {field.field_type}
      </div>
    )
  }

  return <Renderer field={field} value={value} onChange={onChange} />
}

const DoctypeForm = ({ doc }: { doc: Record<string, any> }) => {
  const { child } = useParams()

  const docFields = useAppSelector((state) => {
    const items = state.sidemenu.items
    if (!parent) return []

    const topLevel = items.find((item) => item.target_doctype === doc.doctype)

    if (topLevel) {
      if (!topLevel.is_parent) {
        return topLevel.list_fields || []
      }
      return []
    }

    for (const item of items) {
      if (item.is_parent && item.children) {
        const childMatch = item.children.find(
          (child) => child.target_doctype === doc.doctype
        )
        if (childMatch) {
          return childMatch.list_fields || []
        }
      }
    }

    return []
  })

  const [formData, setFormData] = useState<Record<string, any>>(doc)

  const handleChange = (fieldname: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldname]: value }))
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold mb-2">{child}</h2>

      {docFields.length > 0 ? (
        docFields.map((field) => (
          <div key={field.field_name} className="space-y-1">
            {field.field_type !== 'Check' && field.field_type !== 'Button' && (
              <label className="block text-sm font-medium">
                {field.field_label}
              </label>
            )}

            <FrappeField
              field={field}
              value={formData[field.field_name]}
              onChange={(val) => handleChange(field.field_name, val)}
            />
          </div>
        ))
      ) : (
        <div className="text-gray-500">No fields</div>
      )}

      {/* <pre className="bg-content2 p-2 rounded-md text-wrap">
        {JSON.stringify(formData, null, 2)}
      </pre> */}
    </div>
  )
}

export default DoctypeForm
