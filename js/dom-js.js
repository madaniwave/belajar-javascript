const catatan = document.getElementsByClassName("catatan");

console.log(catatan)
catatan[0].textContent = "Urutan ke satu"
catatan[1].textContent = "Urutan ke kedua"
catatan[2].textContent = "Urutan ke ketiga"

// catatan[1].style.color ="red"

// masalahnya, gimana caranya agar semua yang memiliki classname
// class "catatan" menjadi text berwarna merah?
// dan seandainya yang memiliki class "catatan" ada 1000, kemudian tempatya juga berbeda beda

// karena bayak kita membutuhkan index
//kerena banyak kita meggunakan array

//looping => konsep berputar dari mana sampai mana!

// looping 
// for (insial;kondisi;iterasi){}
// insial => dari urutan ke berapa?
// kondisi => keadaan kapan dia harus berputa?
// iterasi => bagaimanacara melangkah ke putaran berikutnya

for (let urutan = 0; urutan < catatan.length; urutan +=2) {
    catatan[urutan].style.color ="red"
}

//     if (urutan === 0) {
//         catatan[urutan].textContent ="ini yang pertama"
//     }
// 