// PR

// 1. Function: countWords
// Deskripsi: Buat function yang menerima string kalimat, lalu mengembalikan jumlah kata pada string tersebut.

// 2. formatNamaSantri
// Deskripsi:
// Buat function yang mengubah seluruh huruf dari input nama santri menjadi huruf kapital

function countWords(kalimat){
    return kalimat.length
}

console.log("", countWords("ini sebuah kalimat"))

function formatNamaSantri (namaSantri){
    return namaSantri.toUpperCase()
}


console.log(formatNamaSantri("ammar zain")); // "AMMAR ZAIN"
console.log(formatNamaSantri("Fatimah"));    // "FATIMAH"
