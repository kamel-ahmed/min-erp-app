import { Button } from "@heroui/button";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { ChevronDownIcon } from "../../assets/icons";
import { useAppSelector } from "../../app/hooks";

export const MainAction = ({
  docData,
  actionsData,
  handleAction,
  isApplying,
  isDirty,
  saveActionLoading,
  cancelActionLoading,
}: any) => {
  if (!docData) return null;

  const doctypeInfo = useAppSelector((state) =>
    state.sidemenu.doctypes.find((dt) => dt.target_doctype === docData.doctype)
  );

  const isSingle = doctypeInfo?.target_doctype_info?.issingle;
  const isSubmittable = doctypeInfo?.target_doctype_info?.is_submittable;
  const { docstatus } = docData;

  // If there are workflow actions available, show dropdown
  if (actionsData?.message?.length) {
    return (
      <Dropdown>
        <DropdownTrigger>
          <Button
            color="primary"
            endContent={<ChevronDownIcon />}
            isDisabled={isApplying}
          >
            Actions
          </Button>
        </DropdownTrigger>
        <DropdownMenu>
          {actionsData.message.map((action: any) => (
            <DropdownItem
              key={action.action}
              onPress={() => handleAction(action)}
            >
              {action.action}
            </DropdownItem>
          ))}
        </DropdownMenu>
      </Dropdown>
    );
  }

  if (docstatus === 0 && (!isSubmittable || isSingle || isDirty)) {
    return (
      <Button
        color="success"
        isDisabled={!isDirty}
        isLoading={isApplying || saveActionLoading || cancelActionLoading}
        onPress={() => handleAction({ action: "Save" })}
      >
        Save
      </Button>
    );
  }

  if (docstatus === 0 && isSubmittable && !isSingle) {
    return (
      <Button
        color="success"
        isDisabled={isApplying || saveActionLoading || cancelActionLoading}
        onPress={() => handleAction({ action: "Submit" })}
      >
        Submit
      </Button>
    );
  }

  if (docstatus === 1) {
    return (
      <Button
        color="danger"
        isDisabled={isApplying || saveActionLoading || cancelActionLoading}
        onPress={() => handleAction({ action: "Cancel" })}
      >
        Cancel
      </Button>
    );
  }

  if (docstatus === 2) {
    return (
      <Button
        color="secondary"
        isDisabled
        onPress={() => handleAction({ action: "Amend" })}
      >
        Amend
      </Button>
    );
  }

  return null;
};
