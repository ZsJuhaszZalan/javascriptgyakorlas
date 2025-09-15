// Feladat: Hozz létre egy szamok tömböt a következő értékekkel: [3, 7, 2, 9, 5]
// Írd ki a tömb hosszát
// Írd ki az első és az utolsó elemet
// Add össze a tömb összes elemét egy for ciklussal

let szamok = [3, 7, 2, 9, 5]
console.log(szamok.length)
console.log(szamok[0])
console.log(szamok[szamok.length - 1])

let sum = 0
for (let i = 0; i < szamok.length; i++) {
    sum += szamok[i]
}
console.log(sum)