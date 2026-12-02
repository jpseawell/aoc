import { readInput } from "./utils";

const sampleInput = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

const inputPath = "./input/1.txt";

// const input = sampleInput;
const input = readInput(inputPath).map((val) => parseInt(val));

// console.log(input);

// Pt. 1
// x sample input should yield: 186276

const occurrences: Record<number, number> = {};

for (let i = 0; i < input.length; i++) {
  occurrences[input[i]]
    ? (occurrences[input[i]] += 1)
    : (occurrences[input[i]] = 1);
}

const top3Product = Object.entries(occurrences)
  .sort(([, a], [, b]) => b - a)
  .slice(0, 3)
  .map(([keyStr]) => parseInt(keyStr))
  .reduce((product, val) => (product *= val));

console.log(top3Product);

// Pt. 2
// - sample input should yield: 193050
const bottom3Product = Object.entries(occurrences)
  .sort(([, a], [, b]) => a - b)
  .slice(0, 3)
  .map(([keyStr]) => parseInt(keyStr))
  .reduce((product, val) => (product *= val));

console.log(bottom3Product);
