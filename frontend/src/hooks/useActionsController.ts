import { useNavigate, useParams } from "react-router";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  useFrappeGetCall,
  useFrappeGetDoc,
  useFrappePostCall,
} from "frappe-react-sdk";
import { setFormValue } from "../features/formSlice";
import { setList } from "../features/listSlice";

export const useActionsController = () => {
  const { doctype, docname } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isNew = docname?.startsWith("new");
  const newForm = useAppSelector((state) => state.form);
  const selectedDocs = useAppSelector((state) => state.list.docs);

  // Post calls
  const {
    call: applyWorkflow,
    loading: isApplying,
    error: workflowError,
  } = useFrappePostCall("frappe.model.workflow.apply_workflow");
  const {
    call: saveAction,
    loading: saveActionLoading,
    error: saveActionError,
  } = useFrappePostCall("frappe.desk.form.save.savedocs");
  const {
    call: cancelAction,
    loading: cancelActionLoading,
    error: cancelActionError,
  } = useFrappePostCall("frappe.desk.form.save.cancel");

  // Get doc
  const {
    data: docData,
    mutate: mutateDoc,
    isLoading,
  } = useFrappeGetDoc(doctype!, isNew ? undefined : docname!);

  // Get workflow actions
  const { data: actionsData, mutate: mutateActions } = useFrappeGetCall(
    "frappe.model.workflow.get_transitions",
    docData ? { doc: docData } : undefined
  );

  // Delete Docs

  const { call: deleteItems, loading: deleteItemsLoading } = useFrappePostCall(
    "frappe.desk.reportview.delete_items"
  );

  // Delete Doc

  const { call: deleteDoc } = useFrappePostCall("frappe.client.delete");

  // Check if any fields changed
  const isDirty =
    Object.keys(newForm.values).some((key) => {
      const original = docData?.[key];
      const current = newForm.values[key];
      return JSON.stringify(original) !== JSON.stringify(current);
    }) && !docData?.docstatus;

  // Refresh function (for button)
  const refresh = async () => {
    await mutateDoc();
    await mutateActions?.();
  };

  const confirmAction = async (action: any) => {
    try {
      if (action.allowed) {
        frappe.dom.freeze();
        await applyWorkflow({ doc: docData, action: action.action });
        await refresh();
        frappe.dom.unfreeze();
        return;
      }

      if (action.action === "Cancel") {
        frappe.dom.freeze();
        await cancelAction({ doctype, name: docname });
        await refresh();
        frappe.utils.play_sound("cancel");
        frappe.dom.unfreeze();
        return;
      }

      if (action.action === "Save") {
        if (!isDirty) return;

        const payloadDoc = {
          ...docData,
          ...newForm.values,
          doctype: docData?.doctype || newForm.doctype,
        };

        frappe.dom.freeze("Saving...");
        const res = await saveAction({
          doc: JSON.stringify(payloadDoc),
          action: "Save",
        });
        frappe.dom.unfreeze();
        dispatch(setFormValue(res.docs[0]));
        navigate(`/doctype/${doctype}/${res.docinfo.name}`);
        frappe.utils.play_sound("click");
        return;
      }

      if (action.action === "Delete") {
        frappe.dom.freeze("Deleting...");
        await deleteItems({
          doctype,
          items: JSON.stringify(selectedDocs),
        });
        frappe.dom.unfreeze();
        dispatch(setList([]));
        frappe.utils.play_sound("delete");
        return;
      }

      if (action.action === "Delete Doc") {
        frappe.dom.freeze("Deleting...");
        await deleteDoc({
          doctype,
          name: docname,
        });
        frappe.dom.unfreeze();
        frappe.utils.play_sound("delete");
        navigate(`/doctype/${doctype}`);
        return;
      }

      const res = await saveAction({
        doc: JSON.stringify(docData),
        action: action.action,
      });
      frappe.utils.play_sound("submit");
      navigate(`/doctype/${doctype}/${res.docinfo.name}`);
    } catch (err: any) {
      frappe.dom.unfreeze();
      frappe.throw({
        message:
          err.exception ||
          saveActionError?.exception ||
          workflowError?.exception ||
          cancelActionError?.exception ||
          err,
        title:
          err.exc_type ||
          saveActionError?.exc_type ||
          workflowError?.exc_type ||
          cancelActionError?.exc_type,
      });
    }
  };

  const handleAction = (action: any) => {
    frappe.confirm(
      `Are you sure you want to ${action.action}?`,
      async () => await confirmAction(action),
      () => {},
      action.action
    );
  };

  const generateTempName = (doctype?: string, length = 8) => {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const randomStr = Array.from({ length })
      .map(() => letters[Math.floor(Math.random() * letters.length)])
      .join("");
    return `new-${doctype?.toLowerCase().replace(/\s+/g, "-")}-${randomStr}`;
  };

  const handleAddNew = () => {
    const tempName = generateTempName(doctype);
    navigate(`/doctype/${doctype}/${tempName}`);
  };

  return {
    doctype,
    docname,
    isNew,
    isDirty,
    isLoading,
    docData,
    actionsData,
    mutate: refresh,
    isApplying,
    saveActionLoading,
    cancelActionLoading,
    deleteItemsLoading,
    handleAction,
    handleAddNew,
  };
};
