import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  useDisclosure,
} from '@heroui/modal'
import { useState } from 'react'
import { Chip } from '@heroui/chip'
const FrappeModal = () => {
  const [modalData, setModalData] = useState<any>()
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()

  frappe.msgprint = (msg: string | { message: string; title: string }) => {
    if (typeof msg === 'string') {
      setModalData({ message: msg })
    } else {
      setModalData(msg)
    }
    if (msg instanceof Array) {
      let messages = msg
      const exceptions: any = messages
        .map((m) => {
          if (typeof m == 'string') {
            return JSON.parse(m)
          } else {
            return m
          }
        })
        .filter((m) => m.raise_exception)

      // only show exceptions if any exceptions exist
      if (exceptions.length) {
        messages = exceptions
      }

      messages.forEach(function (m) {
        frappe.msgprint(m)
      })
      return
    }
    onOpen()
  }

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="top"
      onClose={onClose}
      hideCloseButton
    >
      <ModalContent>
        <ModalHeader className="modal-header">
          <Chip
            variant="dot"
            color={modalData?.indicator ? 'danger' : 'primary'}
          >
            {modalData?.title || modalData?.indicator ? 'Error' : 'Message'}
          </Chip>
        </ModalHeader>
        <ModalBody className="modal-body">{modalData?.message}</ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default FrappeModal
