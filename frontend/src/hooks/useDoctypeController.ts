import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useDispatch } from "react-redux";
import { useFrappeGetDoc, useFrappePostCall } from "frappe-react-sdk";
import { useAppSelector } from "../app/hooks";
import { setAllFormValues, setDoctype } from "../features/formSlice";

export const useDoctypeController = () => {
  const { doctype, docname } = useParams<{
    doctype: string;
    docname: string;
  }>();
  const dispatch = useDispatch();
  const doctypes = useAppSelector((s) => s.sidemenu.doctypes);
  const formValues = useAppSelector((s) => s.form.values);

  const { call: searchLink } = useFrappePostCall(
    "frappe.desk.search.search_link"
  );
  const [linkCache, setLinkCache] = useState<Record<string, any[]>>({});

  const isNewDoc = docname?.startsWith("new-");
  const { data, isLoading, error } = useFrappeGetDoc(
    doctype!,
    isNewDoc ? undefined : docname!,
    isNewDoc ? null : { swrKey: [doctype, docname] }
  );
  useEffect(() => {
    if (isNewDoc) {
      const dtFields =
        doctypes.find((d) => d.target_doctype === doctype)?.fields ?? [];

      const defaults: Record<string, any> = {};
      dtFields.forEach((f: any) => {
        const fname = f.field_data.fieldname;
        defaults[fname] =
          f.field_data.default !== undefined
            ? f.field_data.default
            : "";
      });

      defaults["doctype"] = doctype;
      defaults["docstatus"] = 0;

      dispatch(setDoctype(doctype!));
      dispatch(setAllFormValues(defaults));
    } else if (data) {
      dispatch(setAllFormValues(data));
    }
  }, [data, doctypes, doctype, dispatch, isNewDoc]);

  const fetchLinkOptions = async (linkDoctype: string, txt = "") => {
    try {
      const res = await searchLink({ doctype: linkDoctype, txt });
      const items = res?.message ?? [];
      setLinkCache((prev) => ({ ...prev, [linkDoctype]: items }));
      return items;
    } catch (err) {
      console.error("searchLink error", err);
      return [];
    }
  };

  const fields = doctypes.find((d) => d.target_doctype === doctype)?.fields;

  return {
    doctype,
    docname,
    isNewDoc,
    isLoading,
    error,
    data,
    formValues,
    fields,
    linkCache,
    fetchLinkOptions,
  };
};
