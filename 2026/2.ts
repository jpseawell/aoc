import { readInput } from "./utils";

// Pt. 1
// const sampleInput = "obbvb"; // 16
// const sampleInput = "roygbv"; // 11
// const sampleInput = "vbgyor"; // 30
// const sampleInput = "vvvvvv"; // 35
const realInput = readInput("./input/2.txt");
// console.log(realInput);

const program = realInput[0];

const waypoints: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};
const totalWaypoints = Object.keys(waypoints).length;

const findDistance = (program: string) => {
  let currentPosition = waypoints["r"]; // 0
  let distance = 0;

  for (let i = 0; i < program.length; i++) {
    const targetLetter = program[i];
    const targetPosition = waypoints[targetLetter];

    const loop = targetPosition <= currentPosition ? totalWaypoints : 0;
    const diff = targetPosition - currentPosition + loop;

    // console.log(`robot travels distance ${diff} to next ${program[i]} waypoint`);
    distance += diff;
    currentPosition = waypoints[targetLetter];
  }

  return distance;
};
// console.log(`distance: ${findDistance(program)}`);

// Pt. 2
const rearrange = (str: string) => {
  // 'R's first, and then descending groups of letters
  const arr = str.split("");
  // console.log(arr);

  const sorted = [...arr].sort((a, b) => {
    if (waypoints[a] === 0) return -1;
    if (waypoints[b] === 0) return 1;
    return waypoints[b] - waypoints[a];
  });

  // console.log(sorted);
  return sorted.join("");
};

// const ex = "rybryb"; // 32
// const ex = "vrvbvg"; // 33
// const ex = "groovyyoyo"; // 55
// const ex = "roygbvroygbvroygbv"; // 103

const rearranged = rearrange(realInput[0]);
const distance = findDistance(rearranged);
console.log(distance);
