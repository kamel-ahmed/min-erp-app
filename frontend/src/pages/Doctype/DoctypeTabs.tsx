import { Tabs, Tab } from "@heroui/tabs";
import { Card, CardBody } from "@heroui/card";
import { RowRenderer } from "./RowRenderer";

const buildTabs = (fields: any[]) => {
  const tabs: any[] = [{ title: "Details", rows: [] }];
  let currentTab = tabs[0];
  let currentRow: any = { columns: [{ fields: [] }] };
  let currentColIndex = 0;

  const isRowNonEmpty = (row: any) =>
    row.columns.some((c: any) => (c.fields || []).length > 0);

  const pushRow = () => {
    if (isRowNonEmpty(currentRow)) currentTab.rows.push(currentRow);
    currentRow = { columns: [{ fields: [] }] };
    currentColIndex = 0;
  };

  fields.forEach((field) => {
    const ft = field.field_data.fieldtype;
    if (ft === "Tab Break") {
      pushRow();
      const title =
        field.field_label || field.field_name || `Tab ${tabs.length + 1}`;
      const newTab = { title, rows: [] };
      tabs.push(newTab);
      currentTab = newTab;
    } else if (ft === "Section Break") {
      pushRow();
      currentRow = { columns: [{ fields: [] }], section: field };
      currentColIndex = 0;
    } else if (ft === "Column Break") {
      currentRow.columns.push({ fields: [] });
      currentColIndex++;
    } else {
      currentRow.columns[currentColIndex].fields.push(field);
    }
  });

  pushRow();
  return tabs;
};
export const DoctypeTabs = ({
  fields,
  formValues,
  isNewDoc,
  linkCache,
  fetchLinkOptions,
}: any) => {
  const tabs = buildTabs(fields);

  return (
    <Tabs aria-label="Doctype Tabs" className="w-full" variant="underlined">
      {tabs.map((tab: any, tidx: number) => (
        <Tab key={tidx} title={tab.title}>
          <Card shadow="none">
            <CardBody className="p-4 space-y-6">
              {tab.rows.map((row: any, rIdx: number) => (
                <RowRenderer
                  key={rIdx}
                  row={row}
                  isNewDoc={isNewDoc}
                  formValues={formValues}
                  linkCache={linkCache}
                  fetchLinkOptions={fetchLinkOptions}
                />
              ))}
            </CardBody>
          </Card>
        </Tab>
      ))}
    </Tabs>
  );
};
