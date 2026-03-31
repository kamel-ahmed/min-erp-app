import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { useEffect } from "react";
import { emitter } from "../../lib/event-bus";
import { Button } from "@heroui/button";

const NoAuth = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  useEffect(() => {
    const handler = () => {
      onOpen();
    };
    emitter.on("toggle-auth-modal", handler);

    return () => emitter.off("toggle-auth-modal", handler);
  }, []);

  const handleLogin = () => {
    location.href = "/login";
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false} hideCloseButton>
      <ModalContent>
        <ModalHeader>No Auth</ModalHeader>
        <ModalBody>You don't have access</ModalBody>
        <ModalFooter>
          <Button color="danger" onPress={handleLogin}>
            Login
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default NoAuth;
