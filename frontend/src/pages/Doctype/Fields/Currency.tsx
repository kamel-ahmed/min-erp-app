import { Input } from "@heroui/input";

const CurrencyField = ({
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
    type="number"
    endContent={erpnext.get_currency() ?? "SAR"}
    value={value ?? fdefault ?? ""}
    onChange={onChange}
    isDisabled={readOnly}
    isRequired={required}
    fullWidth
    className={isHidden ? "hidden" : ""}
  />
);

export default CurrencyField;
