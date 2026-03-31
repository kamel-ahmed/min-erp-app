import { Input } from "@heroui/input";
import { useEffect, useMemo, useState } from "react";
import { FieldRenderer } from "../Doctype/FieldRenderer";
import { useDoctypeController } from "../../hooks/useDoctypeController";
import { useAppSelector } from "../../app/hooks";

function arraysEqual(a: any[], b: any[]) {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].name !== b[i].name) return false; // compare by name (unique id)
  }
  return true;
}

const Filters = ({
  curListFields,
  listData,
  onFilterChange,
}: {
  curListFields: any[];
  listData: any[];
  onFilterChange: (filtered: any[]) => void;
}) => {
  const [name, setName] = useState("");
  const { linkCache, fetchLinkOptions } = useDoctypeController();
  const curList = useAppSelector((state: any) => state.list);

  const listViewFilters = curListFields.filter(
    (field) => field.field_data.in_standard_filter
  );

  const filtered = useMemo(() => {
    return listData.filter((data) => {
      const matchesName = name
        ? data.name?.toLowerCase().includes(name.toLowerCase())
        : true;

      const matchesFilters = curList.filters
        ? Object.entries(curList.filters).every(([field, value]) => {
            if (!value) return true;
            return data[field] === value;
          })
        : true;

      return matchesName && matchesFilters;
    });
  }, [name, listData, curList.filters]);

  useEffect(() => {
    onFilterChange((prev: any[]) => {
      if (!arraysEqual(prev, filtered)) {
        return filtered;
      }
      return prev;
    });
  }, [filtered, onFilterChange]);

  return (
    <div className="flex gap-4 justify-between items-center flex-col md:flex-row">
      <div className="flex gap-4 w-fit flex-wrap md:flex-nowrap">
        <Input
          size="lg"
          radius="sm"
          placeholder="Search by Name"
          value={name}
          onValueChange={setName}
          isClearable
        />
        {listViewFilters.map((field) => (
          <FieldRenderer
            key={field.field_data.fieldname}
            field={field}
            isFilter
            fetchLinkOptions={fetchLinkOptions}
            linkCache={linkCache}
          />
        ))}
      </div>
      <div>Sorting</div>
    </div>
  );
};

export default Filters;
