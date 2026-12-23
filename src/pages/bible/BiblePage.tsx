import styled from "styled-components";
import PageLayout from "../../components/layout/PageLayout";
import SearchableSelect from "../../components/searchable-select/SearchableSelect";
import { useState } from "react";
import { bibleCharacters } from "./bible-data";
import { Button } from "../../components/button/Button";
import type { HintType } from "./bible-page-types";

const hints: { id: HintType; label: string }[] = [
  { id: "description", label: "Description" },
  { id: "testament", label: "Testament" },
  { id: "books", label: "Book(s)" },
  { id: "event", label: "Event" },
];

export default function BiblePage() {
  const [step, setStep] = useState<HintType>("description");
  const [furthestStep, setFurthestStep] = useState<number>(0);
  const [selectedCharacter, setSelectedCharacter] = useState<string>("");

  const selectedBibleCharacter = bibleCharacters?.[0];

  const options = bibleCharacters.map((character) => {
    return character.name;
  });

  const submitAnswer = () => {
    if (selectedCharacter === selectedBibleCharacter.name) {
      console.log("You win");
    } else {
      const currentIndex = hints.findIndex((hint) => hint.id === step);

      if (currentIndex < hints.length - 1) {
        const nextIndex = currentIndex + 1;

        setFurthestStep((previous) => Math.max(previous, nextIndex));
        setStep(hints[nextIndex].id);
      }
    }
  };

  const getHint = () => {
    switch (step) {
      case "description":
        return selectedBibleCharacter.description;
      case "testament":
        return selectedBibleCharacter.testament;
      case "books":
        return selectedBibleCharacter.books.join(", ");
      case "event":
        return selectedBibleCharacter.event;
    }
  };

  return (
    <PageLayout>
      <ContentContainer>
        <HintContainer>
          <Hint>{getHint()}</Hint>
        </HintContainer>
        <HintNumbers>
          {hints.map((hint, idx) => (
            <HintNumber
              key={hint.id}
              $selected={step === hint.id}
              $disabled={idx > furthestStep}
              onClick={() => {
                if (idx <= furthestStep) {
                  setStep(hint.id);
                }
              }}
            >
              {idx + 1}
            </HintNumber>
          ))}
        </HintNumbers>
        <SearchableSelect
          options={options}
          value={selectedCharacter}
          onChange={setSelectedCharacter}
          placeholder="Select a character..."
        />
        <Button onClick={submitAnswer}>Submit</Button>
      </ContentContainer>
    </PageLayout>
  );
}

const ContentContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  maxWidth: "500px",
  margin: "0 auto",
});

const HintNumbers = styled("div")({
  display: "flex",
  gap: "16px",
});

const HintNumber = styled("div")<{
  $selected: boolean;
  $disabled: boolean;
}>(({ $selected, $disabled }) => ({
  width: "50px",
  height: "50px",
  borderRadius: "16px",
  border: "2px solid var(--primary-color)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: $selected ? "yellow" : "transparent",
  opacity: $disabled ? 0.3 : 1,
  cursor: $disabled ? "not-allowed" : "pointer",
  pointerEvents: $disabled ? "none" : "auto",
}));
const HintContainer = styled("div")({
  width: "500px",
  height: "300px",
  borderRadius: "16px",
  border: "2px solid var(--primary-color)",
  padding: "48px",
  textAlign: "center",
});

const Hint = styled("div")({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100%",
});

// Round	Clue type	Example
// 1	Description	A short description of their life or significance
// 2	Bible books	Which books of the Bible mention them?
// 3	Testament	Old Testament or New Testament?
// 4	Relationships	Who were their parents, spouse, children or associates?
// 5	Key event	Something significant they did or experienced
// 6	Direct clue	An alternative name, distinctive fact or very obvious clue
