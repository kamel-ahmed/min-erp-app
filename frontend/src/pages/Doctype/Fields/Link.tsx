// src/components/Doctype/fields/LinkField.tsx
import { useState, useEffect, useMemo } from "react";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";

const LinkField = ({
  field,
  value,
  onChange,
  readOnly,
  linkCache,
  fetchLinkOptions,
  isHidden,
}: any) => {
  const linkDoctype = field.field_data.options;
  const [options, setOptions] = useState(linkCache?.[linkDoctype] ?? []);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setOptions(linkCache?.[linkDoctype] ?? []);
  }, [linkCache, linkDoctype]);

  const defaultItems = useMemo(
    () =>
      Array.from(
        new Set([
          value,
          ...options.map(
            (it: any) => it?.value ?? it?.name ?? it?.label ?? String(it)
          ),
        ])
      )
        .filter(Boolean)
        .map((v) => ({ value: v })),
    [options, value]
  );

  const handleFocus = async () => {
    try {
      if (!options.length) {
        setIsLoading(true);
        const fetched = await fetchLinkOptions?.(linkDoctype, "");
        setOptions(fetched ?? []);
      }
    } catch (err: any) {
      frappe.throw({
        message: err?.message.exception || err?.message,
        title: "Error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Autocomplete
      label={field.field_label}
      size="sm"
      isDisabled={readOnly}
      isLoading={isLoading}
      defaultItems={defaultItems}
      selectedKey={value}
      onSelectionChange={(key) => onChange(key)}
      onFocus={handleFocus}
      className={`w-full ${isHidden && "hidden"}`}
      classNames={{ selectorButton: readOnly && "hidden" }}
    >
      {(item) => (
        <AutocompleteItem key={item.value} textValue={item.value}>
          {item.value}
        </AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default LinkField;
