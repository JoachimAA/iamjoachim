import styled from "styled-components";
import PageLayout from "../components/layout/PageLayout";
import SearchableSelect from "../components/searchable-select/SearchableSelect";
import { useState } from "react";

export default function BiblePage() {
  const hints = [1, 2, 3, 4];
  const [selected, setSelected] = useState<string>("");
  return (
    <PageLayout>
      <ContentContainer>
        <ClueContainer />
        <HintNumbers>
          {hints.map((value, idx) => {
            return <HintNumber key={idx}>{value}</HintNumber>;
          })}
        </HintNumbers>
        <SearchableSelect
          options={[
            "Apple",
            "Banana",
            "Orange",
            "Pineapple",
            "Strawberry",
            "Watermelon",
          ]}
          value={selected}
          onChange={setSelected}
          placeholder="Select a fruit..."
        />
      </ContentContainer>
    </PageLayout>
  );
}

const ContentContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
});

const HintNumbers = styled("div")({
  display: "flex",
  gap: "16px",
});

const HintNumber = styled("div")({
  width: "50px",
  height: "50px",
  borderRadius: "16px",
  border: "2px solid var(--primary-color)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
});

const ClueContainer = styled("div")({
  width: "500px",
  height: "300px",
  borderRadius: "16px",
  border: "2px solid var(--primary-color)",
});
