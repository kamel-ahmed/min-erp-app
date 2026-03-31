import { useEffect } from "react";
import { Button } from "@heroui/button";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { MoreIcon, PlusIcon, RefreshIcon } from "../../assets/icons";

import { useActionsController } from "../../hooks/useActionsController";
import { MainAction } from "./MainAction";
import { useAppSelector } from "../../app/hooks";
import { Chip } from "@heroui/chip";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { getStatusColor } from "../../utils/getStatusColor";

const Actions = () => {
  const {
    doctype,
    docname,
    isNew,
    isLoading,
    isDirty,
    actionsData,
    docData,
    handleAction,
    handleAddNew,
    mutate,
    saveActionLoading,
    cancelActionLoading,
    deleteItemsLoading,
    isApplying,
  } = useActionsController();

  const doctypes = useAppSelector((state) => state.sidemenu.doctypes);
  const selectedDocs = useAppSelector((state) => state.list.docs);
  const curFrm = useAppSelector((state) => state.form.values);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if (!docData) return;
      const doctypeInfo = doctypes?.find((d) => d.target_doctype === doctype);
      const isSubmittable = doctypeInfo?.target_doctype_info?.is_submittable;
      const isSingle = doctypeInfo?.target_doctype_info?.issingle;
      const { docstatus } = docData;

      if (e.ctrlKey && e.code === "KeyS") {
        e.preventDefault();
        if (docstatus === 0 || curFrm.docstatus === 0) {
          if (isSubmittable && !isSingle && !isDirty) {
            handleAction({ action: "Submit" });
          } else if (isDirty) {
            handleAction({ action: "Save" });
          }
        }
      }

      if (e.ctrlKey && e.shiftKey && e.code === "KeyD") {
        e.preventDefault();
        handleAction({ action: "Delete Doc" });
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [docData, handleAction, doctypes]);

  if (isLoading) return null;

  return (
    <div className="flex gap-2 justify-between items-center w-full flex-col sm:flex-row">
      <div className="flex gap-2 items-center">
        <Breadcrumbs>
          <BreadcrumbItem isDisabled={!docname} href={`/doctype/${doctype}`}>
            {doctype}
          </BreadcrumbItem>
          <BreadcrumbItem>
            {isNew ? `New ${doctype}` : docname ?? "List"}
          </BreadcrumbItem>
        </Breadcrumbs>
        <Chip
          hidden={!docname || (!docData.workflow_state && !docData.status)}
          radius="sm"
          color={
            getStatusColor(docData.workflow_state || docData.status) || "danger"
          }
          className="min-w-28 text-center"
        >
          {isDirty
            ? __("Not Saved")
            : docData.workflow_state
            ? docData.workflow_state
            : docData.status}
        </Chip>
      </div>
      <div className="flex gap-2 self-end">
        {doctype && !docname ? (
          <>
            {selectedDocs.length ? (
              <Button
                isLoading={deleteItemsLoading}
                color="danger"
                onPress={() => handleAction({ action: "Delete" })}
              >
                {__(`Delete ${selectedDocs.length} rows`)}
              </Button>
            ) : null}
            <Button
              isIconOnly
              color="default"
              onPress={mutate}
              className="group"
            >
              <RefreshIcon />
            </Button>
            <Button
              color="primary"
              endContent={<PlusIcon />}
              onPress={handleAddNew}
            >
              Add {doctype}
            </Button>
          </>
        ) : isNew ? (
          <Button
            color="primary"
            isLoading={saveActionLoading}
            onPress={() => handleAction({ action: "Save" })}
          >
            Save
          </Button>
        ) : (
          <>
            <Button
              isIconOnly
              color="warning"
              onPress={mutate}
              className="group"
            >
              <RefreshIcon />
            </Button>
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly color="default">
                  <MoreIcon />
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownItem
                  shortcut="Ctrl Shift D"
                  key={"delete"}
                  color="danger"
                  onPress={() => handleAction({ action: "Delete Doc" })}
                >
                  {__(`Delete`)}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <MainAction
              docData={docData}
              isDirty={isDirty}
              actionsData={actionsData}
              handleAction={handleAction}
              isApplying={isApplying}
              saveActionLoading={saveActionLoading}
              cancelActionLoading={cancelActionLoading}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Actions;
