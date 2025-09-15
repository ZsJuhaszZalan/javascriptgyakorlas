// Feladat: Készíts egy szavak tömböt, pl. ["alma", "körte", "barack"].
//  Írj egy osszefuz(tomb) függvényt, ami összefűzi őket egyetlen szöveggé, szóközökkel elválasztva.
//   "alma körte barack"

function osszefuz(tomb) {
    return tomb.join(' ');
}

let szavak = ["alma", "körte", "barack"];
let osszefuzott = osszefuz(szavak);
console.log(osszefuzott);