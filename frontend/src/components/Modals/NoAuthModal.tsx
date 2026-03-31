import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { useEffect } from "react";

const NoAuthModal = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  useEffect(() => {
    onOpen();
  }, []);
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      hideCloseButton
      isDismissable={false}
    >
      <ModalContent>
        <ModalHeader>{__("Not Authorized")}</ModalHeader>
        <ModalBody>{__("Please login and try again")}</ModalBody>
        <ModalFooter>
          <Button
            onPress={() => (window.location.pathname = "/login")}
            color="primary"
          >
            {__("Login")}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default NoAuthModal;
