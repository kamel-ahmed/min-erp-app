import { Button } from "@heroui/button";
import {
  type Selection,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import { useCallback, useMemo, useState } from "react";
import { EditIcon } from "../../../assets/icons";
import { useFrappeGetDoc, useFrappePostCall } from "frappe-react-sdk";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { setFormValue } from "../../../features/formSlice";
import { FieldRenderer } from "../FieldRenderer";

const ChildTable = ({
  field,
  formValues,
  linkCache,
  fetchLinkOptions,
}: any) => {
  const options = useMemo(
    () => field.field_data.options,
    [field.field_data.options]
  );
  const curFrm = useAppSelector((state) => state.form.values);
  const dispatch = useAppDispatch();
  const { data: childMeta, isLoading: metaLoading } = useFrappeGetDoc(
    "DocType",
    options
  );

  const allFields = childMeta?.fields ?? [];
  const listFields = allFields.filter((f: any) => f.in_list_view);
  const [selectedRows, setSelectedRows] = useState<Selection>(new Set([]));
  const isDisabled = !!(curFrm?.docstatus === 1 || curFrm?.docstatus === 2);
  const items = formValues[field.field_data.fieldname] ?? [];
  const { call: getItemDetails, error: getItemError } = useFrappePostCall(
    "erpnext.stock.get_item_details.get_item_details"
  );
  const tableColumns = [
    { fieldname: "idx", label: "No." },
    ...listFields,
    { fieldname: "actions", label: "Actions" },
  ];

  const handleFetchItemDetails = async (itemCode: string, row: any) => {
    if (!itemCode) return;

    const parentDoc = curFrm;

    const args = {
      item_code: row.item_code,
      barcode: row.barcode || null,
      currency: parentDoc.currency,
      is_internal_supplier: 0,
      update_stock: 0,
      conversion_rate: 1,
      price_list: parentDoc.doctype.includes("Sales")
        ? parentDoc.selling_price_list
        : parentDoc.buying_price_list || "",
      price_list_currency: parentDoc.currency,
      plc_conversion_rate: 1,
      company: parentDoc.company,
      is_pos: 0,
      is_return: 0,
      is_subcontracted: 0,
      ignore_pricing_rule: 0,
      doctype: parentDoc.doctype,
      name: parentDoc.name,
      qty: row.qty || 1,
      net_rate: row.net_rate || 0,
      base_net_rate: row.base_net_rate || 0,
      stock_qty: row.stock_qty || 0,
      conversion_factor: row.conversion_factor || 0,
      weight_per_unit: row.weight_per_unit || 0,
      weight_uom: row.weight_uom || "",
      stock_uom: row.stock_uom || "Nos",
      pos_profile: parentDoc.pos_profile || "",
      cost_center: row.cost_center || parentDoc.cost_center,
      child_doctype: row.doctype,
      child_docname: row.name,
      is_old_subcontracting_flow: 0,
      use_serial_batch_fields: 1,
    };
    try {
      const res = await getItemDetails({
        doc: parentDoc,
        args,
      });

      if (!res?.message) return;

      const updatedRow = { ...row, ...res.message };

      const parentArray = [...(parentDoc[row.parentfield] ?? [])];
      parentArray[row.idx - 1] = updatedRow;

      dispatch(
        setFormValue({
          fieldname: row.parentfield,
          value: parentArray,
        })
      );
    } catch (err: any) {
      const errMsg =
        getItemError?.exception ||
        err.exception ||
        (typeof err === "string" ? err : err.message) ||
        JSON.stringify(err);

      const errTitle =
        getItemError?.exc_type ||
        err.exc_type ||
        "Error while fetching item details";

      frappe.throw({
        message: errMsg,
        title: errTitle,
      });
    }
  };

  const renderCell = useCallback(
    (item: any, columnKey: string) => {
      switch (columnKey) {
        case "idx":
          return item.idx;
        case "actions":
          return (
            <Button
              color="primary"
              isDisabled={isDisabled}
              isIconOnly
              onPress={() => console.log("Edit", item)}
              variant="light"
            >
              <EditIcon />
            </Button>
          );
        default:
          const curField = listFields.find((f) => f.fieldname === columnKey);
          return (
            <FieldRenderer
              field={{ field_data: curField }}
              formValues={item}
              isNewDoc={!isDisabled}
              parentField={field.field_data.fieldname}
              linkCache={linkCache}
              fetchLinkOptions={fetchLinkOptions}
              isChildTable
              fetchRowData={
                curField.fieldname === "item_code"
                  ? handleFetchItemDetails
                  : undefined
              }
            />
          );
      }
    },
    [isDisabled, listFields]
  );

  const handleAddRow = () => {
    if (!childMeta) return;

    const newIdx =
      items.length > 0 ? Math.max(...items.map((i) => i.idx)) + 1 : 1;

    const newRow: any = {
      idx: newIdx,
      parent: curFrm.name,
      parenttype: curFrm.doctype,
      parentfield: field.field_data.fieldname,
      doctype: curFrm.doctype,
      child_doctype: options,
    };

    const childFields = childMeta.fields.filter(
      (f) =>
        !f.hidden &&
        f.fieldtype !== "Section Break" &&
        f.fieldtype !== "Column Break"
    );

    childFields.forEach((f: any) => {
      switch (f.fieldtype) {
        case "Link":
          newRow[f.fieldname] = "";
          break;
        case "Check":
          newRow[f.fieldname] = 0;
          break;
        case "Currency":
        case "Float":
        case "Int":
          newRow[f.fieldname] = f.default ?? 0;
          break;
        default:
          newRow[f.fieldname] = f.default ?? "";
      }
    });

    dispatch(
      setFormValue({
        fieldname: field.field_data.fieldname,
        value: [...items, newRow],
      })
    );
  };

  const handleRowDelete = () => {
    if (selectedRows === "all") {
      dispatch(
        setFormValue({ fieldname: field.field_data.fieldname, value: [] })
      );
    } else {
      dispatch(
        setFormValue({
          fieldname: field.field_data.fieldname,
          value: Array.from(items).filter(
            (item) => !Array.from(selectedRows).includes(item.idx.toString())
          ),
        })
      );
    }

    setSelectedRows(new Set([]));
  };

  return (
    <Table
      aria-label={`${field.field_data.label || "Child Table"}`}
      selectionMode={isDisabled ? "none" : "multiple"}
      radius="sm"
      onRowAction={() => {}}
      rowHeight={90}
      selectedKeys={
        selectedRows === "all"
          ? "all"
          : new Set(Array.from(selectedRows).map(String))
      }
      onSelectionChange={setSelectedRows}
      classNames={{
        th: "bg-background text-primary",
        tr: "bg-transparent",
        td: "border border-1 border-primary/10",
        wrapper: "flex-1",
      }}
      bottomContentPlacement="outside"
      bottomContent={
        <div className="flex gap-2" hidden={isDisabled}>
          <Button color="primary" className="w-24" onPress={handleAddRow}>
            Add Row
          </Button>
          <Button
            color="danger"
            hidden={!Array.from(selectedRows).length}
            className="w-24"
            onPress={handleRowDelete}
          >
            Delete
          </Button>
        </div>
      }
    >
      <TableHeader columns={tableColumns}>
        {(column: any) => (
          <TableColumn key={column.fieldname} align="start">
            {column.label}
          </TableColumn>
        )}
      </TableHeader>

      <TableBody items={items} isLoading={metaLoading} emptyContent="No Record">
        {(item: any) => (
          <TableRow key={item.idx}>
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey as string)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default ChildTable;
