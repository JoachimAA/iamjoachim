import type { BibleCharacter } from "./bible-page-types";

export const bibleCharacters: BibleCharacter[] = [
  {
    name: "Abraham",
    books: ["Genesis"],
    testament: "old",
    description:
      "I left behind the life I knew to follow a promise that would change the future of generations.",
    event:
      "I was asked to sacrifice my son Isaac, but God provided a ram instead.",
  },
  {
    name: "King Solomon",
    books: ["1 Kings", "2 Chronicles", "2 Samuel"],
    testament: "old",
    description:
      "I became known for extraordinary wisdom and great wealth, but my choices would eventually divide a kingdom.",
    event:
      "I asked God for wisdom rather than riches and became famous for resolving a dispute between two women claiming the same child.",
  },
];
