import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { useState } from "react";
import { Chip } from "@heroui/chip";
const FrappeMsgPrint = () => {
  const [modalData, setModalData] = useState<any>();
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  frappe.msgprint = (msg: string | { message: string; title: string }) => {
    if (typeof msg === "string") {
      setModalData({ message: msg });
    } else {
      setModalData(msg);
    }
    if (msg instanceof Array) {
      let messages = msg;
      const exceptions: any = messages
        .map((m) => {
          if (typeof m == "string") {
            return JSON.parse(m);
          } else {
            return m;
          }
        })
        .filter((m) => m.raise_exception);

      if (exceptions.length) {
        messages = exceptions;
        frappe.utils.play_sound("error");
      }
      messages.forEach(function (m) {
        frappe.msgprint(m);
      });
      return;
    }
    onOpen();
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="top"
      onClose={onClose}
    >
      <ModalContent>
        <ModalHeader className="modal-header">
          <Chip
            variant="dot"
            color={modalData?.indicator ? "danger" : "primary"}
          >
            {modalData?.title ? modalData?.title : modalData?.indicator ? "Error" : "Message"}
          </Chip>
        </ModalHeader>
        <ModalBody className="modal-body">
          <p>{modalData?.message}</p>
        </ModalBody>
        <ModalFooter>{}</ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default FrappeMsgPrint;
