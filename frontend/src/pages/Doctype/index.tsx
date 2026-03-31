import { Spinner } from "@heroui/spinner";
import { Card } from "@heroui/card";
import { useDoctypeController } from "../../hooks/useDoctypeController";
import { DoctypeTabs } from "./DoctypeTabs";

const Doctype = () => {
  const {
    isLoading,
    error,
    isNewDoc,
    fields,
    formValues,
    linkCache,
    fetchLinkOptions,
  } = useDoctypeController();

  if (isLoading && !isNewDoc)
    return (
      <div className="flex justify-center items-center h-full w-full">
        <Spinner />
      </div>
    );
  if (error) return <div className="text-red-500">Error: {error.message}</div>;
  if (!fields.length) return <div>No fields defined</div>;

  return (
    <Card className="h-full p-2" shadow="sm">
      <DoctypeTabs
        fields={fields}
        isNewDoc={isNewDoc}
        formValues={formValues}
        linkCache={linkCache}
        fetchLinkOptions={fetchLinkOptions}
      />
    </Card>
  );
};

export default Doctype;
