// Feladat: Írj egy legnagyobb(tomb) függvényt, ami visszaadja a tömb legnagyobb elemét.
//  Pl: legnagyobb([3,7,2]) -> 7

function legnagyobb(array) {
    let max = array[0]
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i]
        }
    }
    return max
}

let result = legnagyobb([3, 7, 2, 9, 11, 6])
console.log(result)