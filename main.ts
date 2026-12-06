import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My error correction holds beautifully, right up until a human opens the cryostat for one quick question.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
