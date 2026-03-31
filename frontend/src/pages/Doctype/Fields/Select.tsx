import { Select, SelectItem } from "@heroui/select";

const SelectField = ({
  field,
  value,
  onChange,
  readOnly,
  required,
  isHidden,
  fdefault,
}: any) => {
  const options = field.field_data.options;
  const select_options = options.split("\n").filter(Boolean);

  return (
    <Select
      label={field.field_label}
      selectedKeys={value ? [value] : fdefault ? [fdefault] : []}
      size="sm"
      onSelectionChange={(keys) => {
        Array.from(keys).length === 0 && onChange("");
        const selected = Array.from(keys)[0];
        onChange(selected);
      }}
      isRequired={required}
      isDisabled={readOnly}
      className={isHidden ? "hidden" : ""}
    >
      {select_options.map((option: string) => (
        <SelectItem key={option} textValue={option} isReadOnly={readOnly}>
          {option}
        </SelectItem>
      ))}
    </Select>
  );
};

export default SelectField;
