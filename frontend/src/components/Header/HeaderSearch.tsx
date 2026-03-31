import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { SearchIcon } from "../../assets/icons";
import { useState } from "react";
import { useAppSelector } from "../../app/hooks";

const HeaderSearch = () => {
  const doctypes = useAppSelector((state) => state.sidemenu.doctypes);
  const [query, setQuery] = useState("");

  const filtered = doctypes.filter((dt: any) =>
    dt.route_label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Autocomplete
      placeholder="Search doctypes..."
      startContent={<SearchIcon />}
      radius="lg"
      value={query}
      onValueChange={setQuery}
      className="w-full max-w-md"
>
      {filtered.length ? (
        filtered.map((dt: any) => (
          <AutocompleteItem
            key={dt.target_doctype}
            textValue={dt.target_doctype}
            onSelect={() =>
              (window.location.href = `/doctype/${dt.target_doctype}`)
            }
          >
            {dt.route_label}
          </AutocompleteItem>
        ))
      ) : (
        <AutocompleteItem
          textValue=""
          className="text-gray-400 cursor-not-allowed"
        >
          No results found
        </AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default HeaderSearch;
