export type BibleCharacter = {
  name: string;
  books: string[];
  testament: "old" | "new";
  description: string;
  event: string;
};

export type HintType = "description" | "testament" | "books" | "event";
