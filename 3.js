// Feladat: Írj egy programot, ami három számot vizsgál, és kiírja a legnagyobbat.
//   használj if-else szerkezetet.

let a = 1;
let b = 2;
let c = 3;

if (a > b && a > c) {
    console.log(`A legnagyobb szám: ${a}`);
} else if (b > a && b > c) {
    console.log(`A legnagyobb szám: ${b}`);
} else {
    console.log(`A legnagyobb szám: ${c}`);
}