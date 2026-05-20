import { parse } from "csv-parse";
import { createReadStream } from "node:fs";

const csvPath = new URL("./tasks.csv", import.meta.url);

const parser = createReadStream(csvPath).pipe(
  parse({ delimiter: ",", skipEmptyLines: true })
);

let isFirstLine = true;

for await (const [title, description] of parser) {
  if (isFirstLine) {
    isFirstLine = false;
    continue;
  }

  await fetch("http://localhost:3333/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });

  console.log(`Imported: ${title}`);
}
