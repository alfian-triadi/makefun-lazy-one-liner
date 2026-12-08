import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I bought a robot vacuum so I'd never clean again; it's been dead in the corner a month because plugging it in felt like managing an employee.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
