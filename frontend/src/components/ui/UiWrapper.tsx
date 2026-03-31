import FrappeConfirm from "./confirm";
import FrappeFreeze from "./freeze";
import FrappeMsgPrint from "./msgprint";
import FrappeToast from "./showalert";

const UiWrapper = () => {
  return (
    <>
      <FrappeMsgPrint />
      <FrappeToast />
      <FrappeConfirm />
      <FrappeFreeze />
    </>
  );
};

export default UiWrapper;
