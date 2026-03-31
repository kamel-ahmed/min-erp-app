import { Button } from '@heroui/button'
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from '@heroui/modal'
import { useEffect, useState } from 'react'
import { Input } from '@heroui/input'
const FrappeDialog = () => {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()
  const [dialog, setDialog] = useState<any>(null)
  useEffect(() => {
    if (import.meta.env.DEV) return

    const OriginalDialog = frappe.ui.Dialog

    class ReactDialog extends OriginalDialog {
      constructor(opts: any) {
        super(opts)
      }

      show() {
        setDialog(this)
        onOpen()
      }

      hide() {
        setDialog(null)
        onClose()
      }
    }

    frappe.ui.Dialog = ReactDialog as any
  }, [])

  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="top-center"
        isDismissable={false}
      >
        <ModalContent>
          {dialog && (
            <>
              <ModalHeader className="modal-header">{dialog.title}</ModalHeader>
              <ModalBody className="modal-body space-y-4">
                {dialog.fields_dict &&
                  Object.values(dialog.fields_dict).map((f: any) =>
                    f.df.label ? (
                      <Input
                        label={f.df.label}
                        type="text"
                        defaultValue={f.get_value?.() || ''}
                        onChange={(e) => f.set_input?.(e.target.value)}
                      />
                    ) : null
                  )}
              </ModalBody>
              <ModalFooter className="modal-footer">
                {dialog.secondary_action && (
                  <Button
                    onPress={
                      dialog.secondary_action ||
                      (() => console.log('No action'))
                    }
                    color="danger"
                  >
                    {dialog.secondary_action_label || 'Cancel'}
                  </Button>
                )}
                {dialog.primary_action && (
                  <Button
                    onPress={
                      dialog.primary_action || (() => console.log('No action'))
                    }
                    color="primary"
                  >
                    {dialog.primary_action_label || 'Submit'}
                  </Button>
                )}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}
export default FrappeDialog
