import { Accordion, AccordionItem } from "@heroui/accordion";
import { FieldRenderer } from "./FieldRenderer";

export const RowRenderer = ({
  row,
  formValues,
  linkCache,
  isNewDoc,
  fetchLinkOptions,
}: any) => {
  const grid = (
    <div className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
      {row.columns.map((col: any, cIdx: number) => (
        <div key={cIdx} className="space-y-4">
          {col.fields.map((f: any) => (
            <FieldRenderer
              key={f.field_data.fieldname}
              field={f}
              isNewDoc={isNewDoc}
              formValues={formValues}
              linkCache={linkCache}
              fetchLinkOptions={fetchLinkOptions}
            />
          ))}
        </div>
      ))}
    </div>
  );

  if (row.section?.field_data.collapsible) {
    const hasFields = row.columns.some(
      (col: any) => col.fields && col.fields.length > 0
    );

    if (!hasFields) return null;

    return (
      <Accordion>
        <AccordionItem title={row.section.field_label}>{grid}</AccordionItem>
      </Accordion>
    );
  }

  return (
    <div>
      {row.section && (
        <div className="mb-3 font-semibold">{row.section.field_label}</div>
      )}
      {grid}
    </div>
  );
};
