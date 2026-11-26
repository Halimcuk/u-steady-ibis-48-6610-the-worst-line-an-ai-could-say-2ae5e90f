import { mkdirSync, writeFileSync } from "node:fs";

// One original worst-AI pickup line: romance as a support ticket, flat and faintly ominous.
const line = "Your ticket #1 has been escalated to my heart. Please do not close this chat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
