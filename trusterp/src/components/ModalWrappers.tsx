import FrappeDialog from "./Overrides/FrappeDialog";
import FrappeModal from "./Overrides/FrappeModal";
import FrappeToast from "./Overrides/FrappeToast";
import NoAuth from "./wrappers/NoAuth";

const ModalWrappers = () => {
  return (
    <>
      <NoAuth />
      {/* Overrides */}
      <FrappeModal />
      <FrappeToast />
      <FrappeDialog />
    </>
  );
};

export default ModalWrappers;
