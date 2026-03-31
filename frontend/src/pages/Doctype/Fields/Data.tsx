import { Input } from "@heroui/input";

const DataField = ({
  field,
  value,
  onChange,
  readOnly,
  required,
  isHidden,
  fdefault,
}: any) => (
  <Input
    label={field.field_label}
    size="sm"
    value={value ?? fdefault ?? ""}
    onChange={onChange}
    isDisabled={readOnly}
    isRequired={required}
    fullWidth
    className={isHidden ? "hidden" : ""}
  />
);

export default DataField;
