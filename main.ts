import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Your Wallet the Day After Payday: One Honest Line. Yesterday's fortune
// met rent, a 3,800-yen treat and a phantom gym membership; the wallet
// now reports to one coin, recently promoted to household CFO.
const confession =
  "Yesterday you were rich; today rent, a 3,800-yen 'treat,' and a gym I've never entered have promoted one coin to household CFO.";

const ceiling = 200;
const measured = [...confession].length;
if (measured < 1 || measured > ceiling) {
  throw new Error(`confession measures ${measured} characters, ceiling is ${ceiling}`);
}
if (confession.includes("\n")) {
  throw new Error("the wallet gets one honest line, not a ledger");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession, "utf8");

const filed = readFileSync("/output/entry.txt", "utf8");
if (filed !== confession) {
  throw new Error("entry.txt does not match the wallet's confession");
}

console.log(`${confession} (${measured}/${ceiling} characters)`);
