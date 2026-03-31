import { useDispatch } from "react-redux";
import { setFormValue } from "../../features/formSlice";

import CurrencyField from "./Fields/Currency";
import DataField from "./Fields/Data";
import DefaultField from "./Fields/Default";
import LinkField from "./Fields/Link";
import SelectField from "./Fields/Select";
import ChildTable from "./Fields/ChildTable";
import { useAppSelector } from "../../app/hooks";
import DateField from "./Fields/Date";
import { setFilters } from "../../features/listSlice";

const fieldRegistry: Record<string, any> = {
  Data: DataField,
  Link: LinkField,
  Currency: CurrencyField,
  Select: SelectField,
  Table: ChildTable,
  Date: DateField,
};

export const FieldRenderer = ({
  field,
  formValues,
  isNewDoc,
  isFilter,
  linkCache,
  fetchLinkOptions,
  isChildTable,
  parentField,
  fetchRowData,
}: any) => {
  const dispatch = useDispatch();
  const fname = field.field_data.fieldname;
  const ftype = field.field_data.fieldtype;
  const fdefault = field.field_data.default ?? "";
  const curFrm = useAppSelector((state) => state.form.values);
  const curList = useAppSelector((state) => state.list);
  const fvalue = isFilter
    ? curList.filters[fname]
    : isChildTable
    ? curFrm?.[parentField]?.[formValues.idx - 1]?.[fname]
    : curFrm?.[fname]
    ? curFrm?.[fname]
    : formValues?.[fname];

  const Component = fieldRegistry[ftype] || DefaultField;
  const isHidden = field.field_data.hidden;
  const isFormEditable = !!(
    isFilter ||
    isNewDoc ||
    formValues?.docstatus === 0
  );

  const handleChange = async (val: any) => {
    const newValue = val?.target?.value ?? val;

    if (isFilter) {
      dispatch(setFilters({ [fname]: newValue }));
      return;
    }

    if (isChildTable) {
      const updatedRow = { ...formValues, [fname]: newValue };

      if (fetchRowData) {
        await fetchRowData(newValue, updatedRow);
      } else {
        const parentArray = [...(curFrm[parentField] ?? [])];
        parentArray[formValues.idx - 1] = updatedRow;

        dispatch(
          setFormValue({
            fieldname: parentField,
            value: parentArray,
          })
        );
      }
      return;
    }
    dispatch(setFormValue({ fieldname: fname, value: newValue }));
  };

  return (
    <Component
      field={field}
      value={fvalue}
      formValues={formValues}
      onChange={handleChange}
      readOnly={field.field_data.read_only || !isFormEditable}
      required={field.field_data.reqd}
      linkCache={linkCache}
      fetchLinkOptions={fetchLinkOptions}
      isHidden={isHidden}
      fdefault={isFilter ? "" : fdefault}
      isChildTable={isChildTable}
    />
  );
};
