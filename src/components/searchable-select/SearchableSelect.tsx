import { useState } from "react";
import styled from "styled-components";

import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";

interface SearchableSelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Search...",
  disabled = false,
}: SearchableSelectProps) {
  const [query, setQuery] = useState("");

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Combobox
      value={value}
      onChange={(newValue: string | null) => {
        if (newValue !== null) {
          onChange(newValue);
        }
      }}
      onClose={() => setQuery("")}
      disabled={disabled}
    >
      <Container>
        <Input
          placeholder={placeholder}
          onChange={(event) => setQuery(event.target.value)}
          displayValue={(item: string) => item ?? ""}
        />

        <Options anchor="bottom">
          {filteredOptions.length === 0 ? (
            <Empty>No results found</Empty>
          ) : (
            filteredOptions.map((option) => (
              <Option key={option} value={option}>
                {option}
              </Option>
            ))
          )}
        </Options>
      </Container>
    </Combobox>
  );
}

const Container = styled("div")({
  position: "relative",
  width: "100%",
});

const Input = styled(ComboboxInput)({
  width: "100%",
  padding: "10px 12px",
  border: "1px solid var(--primary-color)",
  borderRadius: "16px",
  outline: "none",
  boxSizing: "border-box",

  "&:focus": {
    borderColor: "var(--primary-color)",
  },

  "&:disabled": {
    opacity: "0.5",
    cursor: "not-allowed",
  },
});

const Options = styled(ComboboxOptions)({
  width: "var(--input-width)",
  maxHeight: "220px",
  overflowY: "auto",
  marginTop: "4px",
  padding: "4px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  background: "white",
  fontFamily: "Sora",
});

const Option = styled(ComboboxOption)({
  padding: "9px 10px",
  borderRadius: "4px",
  fontSize: "14px",
  cursor: "pointer",

  "&[data-focus]": {
    background: "#f0f0f0",
  },

  "&[data-selected]": {
    fontWeight: "600",
  },
});

const Empty = styled("div")({
  padding: "10px",
  color: "#888",
  fontSize: "14px",
});
