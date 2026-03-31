import { Modal, ModalBody, ModalContent, useDisclosure } from "@heroui/modal";
import { useState } from "react";

const FrappeFreeze = () => {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [message, setMessage] = useState("");
  frappe.dom.freeze = (msg: string) => {
    setMessage(msg);
    onOpen();
  };

  frappe.dom.unfreeze = () => onClose();
  return (
    <Modal
      hideCloseButton
      isDismissable={false}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      shadow="none"
      classNames={{
        body: "shadow-none border-0 justify-center font-thin items-center text-2xl text-white",
        base: "bg-transparent",
      }}
    >
      <ModalContent>
        <ModalBody>{message}</ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default FrappeFreeze;
