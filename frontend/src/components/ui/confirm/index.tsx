import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { useEffect, useState } from "react";

const FrappeConfirm = () => {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [modalData, setModalData] = useState({
    message: "",
    action_callback: () => {},
    cancel_callback: () => {},
    title: "",
  });
  frappe.confirm = (
    message: string,
    action_callback?: () => void | Promise<void>,
    cancel_callback?: () => void,
    title?: string
  ) => {
    setModalData({
      message,
      action_callback: async () => {
        try {
          setIsLoading(true);
          await Promise.resolve(action_callback?.());
        } finally {
          setIsLoading(false);
          onClose();
        }
      },
      cancel_callback: () => {
        cancel_callback?.();
        onClose();
      },
      title: title ?? "Confirm",
    });
    onOpen();
  };

  useEffect(() => {
    const handleShortcut = async (e: KeyboardEvent) => {
      if (e.ctrlKey && e.code === "KeyS") {
        e.preventDefault();
        if (isOpen && modalData.action_callback) {
          modalData.action_callback();
        }
      }
    };
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [isOpen, modalData]);

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      onClose={onClose}
      placement="top"
    >
      <ModalContent>
        <ModalHeader>{modalData.title}</ModalHeader>
        <ModalBody>{modalData.message}</ModalBody>
        <ModalFooter>
          <Button onPress={modalData.cancel_callback} color="danger">
            No
          </Button>
          <Button isLoading={isLoading} onPress={modalData.action_callback} color="primary">
            Yes
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default FrappeConfirm;
