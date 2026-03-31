import { useNavigate, useParams } from "react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  type Selection,
} from "@heroui/table";
import { Chip } from "@heroui/chip";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { Spinner } from "@heroui/spinner";
import Filters from "./Filters";
import { useCallback, useEffect, useMemo, useState, type Key } from "react";
import { useAppSelector } from "../../app/hooks";
import { shortRelativeTime } from "../../utils/timeToStringNow";
import { useDispatch, useSelector } from "react-redux";
import { setList } from "../../features/listSlice";
import { getStatusColor } from "../../utils/getStatusColor";

const ListView = () => {
  const { doctype } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentSelection = useSelector((state: any) => state.list);
  const [filteredData, setFilteredData] = useState<any[]>();

  const doctypeFields = useAppSelector(
    (state) =>
      state.sidemenu.doctypes.find((dt) => dt.target_doctype === doctype)
        ?.fields ?? []
  );

  const { data, isLoading } = useFrappeGetDocList(
    doctype!,
    {
      fields: ["*"],
      limit: 50,
      orderBy: { order: "desc", field: "modified" },
    },
    doctype,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      revalidateIfStale: false,
    }
  );

  const hasWorkflow = data?.[0]?.workflow_state;

  const renderCell = useCallback((item: any, columnKey: Key) => {
    const isWorkflow = Boolean(item["workflow_state"]);
    let cellValue = item[columnKey as string];
    switch (columnKey) {
      case "status":
        cellValue = item[isWorkflow ? "workflow_state" : (columnKey as string)];
        return (
          <Chip
            radius="sm"
            color={getStatusColor(item.status) || "danger"}
            className="min-w-28 text-center"
          >
            {cellValue}
          </Chip>
        );
      case "modified":
        return shortRelativeTime(item.modified);
      default:
        return cellValue;
    }
  }, []);

  const handleTableSelection = useCallback(
    (keys: Selection) => {
      const newSelection =
        keys === "all" ? data?.map((d) => d.name) ?? [] : Array.from(keys);

      if (JSON.stringify(newSelection) !== JSON.stringify(currentSelection)) {
        dispatch(setList(newSelection));
      }
    },
    [dispatch, data, currentSelection]
  );

  const columns = useMemo(() => {
    const base = [{ name: "name", label: "Name" }];

    const listFields = doctypeFields
      .filter((dt) => dt.show_in_list)
      .filter(
        (dt, idx, self) =>
          idx ===
          self.findIndex(
            (f) => f.field_data.fieldname === dt.field_data.fieldname
          )
      )
      .map((dt) => ({
        name: dt.field_data.fieldname,
        label: dt.field_label,
      }));

    return [
      ...base,
      ...listFields,
      { name: "modified", label: "Last Modified" },
    ];
  }, [doctypeFields, doctype, hasWorkflow]);

  const handleFilterChange = useCallback((updater: (prev: any[]) => any[]) => {
    setFilteredData((prev) => updater(prev ?? []));
  }, []);

  useEffect(() => {
    if (data && !filteredData?.length) setFilteredData(data);
  }, [data]);

  return (
    <Table
      radius="sm"
      shadow="md"
      aria-label="List view"
      topContent={
        <Filters
          curListFields={doctypeFields}
          listData={data ?? []}
          onFilterChange={handleFilterChange}
        />
      }
      onSelectionChange={handleTableSelection}
      selectionMode="multiple"
      rowHeight={90}
      onRowAction={(k) => {
        navigate(`${k}`);
      }}
      classNames={{
        td: "first:w-12 first:min-w-12 first:max-w-12",
        th: "first:w-12 first:min-w-12 first:max-w-12 bg-background text-primary",
        wrapper: "flex-1",
      }}
    >
      <TableHeader columns={columns}>
        {(column) => (
          <TableColumn
            className={column.name === "modified" ? "text-right" : ""}
            key={column.name}
          >
            {column.label}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody
        items={filteredData ?? data ?? []}
        isLoading={isLoading}
        loadingContent={<Spinner />}
        emptyContent="No data found"
      >
        {(item) => (
          <TableRow key={item.name} className="cursor-pointer">
            {(columnKey) => (
              <TableCell
                className={columnKey === "modified" ? "text-right" : ""}
              >
                {renderCell(item, columnKey)}
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default ListView;
