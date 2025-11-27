let kalimat ="SMA IT HSI, adalah rumahku"

console.log(kalimat.includes("hsi")) //cek kata includes
console.log(kalimat.includes("rumah"))
console.log(kalimat.indexOf("Hsi")) //cek keberapa kata dari sebelumnya indexOf
console.log(kalimat.toUpperCase("SMA IT HSI, ADALAH RUMAHKU" )) //toUpperCase untuk membesar kalimat
console.log(kalimat.toLowerCase("sma it hsi, adalah rumahku ")) //toLowerCase untuk memperkecil kalimat
// perhitungan dalam programmar itu dari angka 0 , bukan dari angka 1

let kegiatan =["Shalat Subuh", "Mengaji", "Sarapan", "Belajar", "Istirahat"]

kegiatan.push("sholat isya", "tidur") // menambahkan suatu elemen pada akhir sebuah array
console.log(kegiatan)

kegiatan.unshift("tahajjud") // unshift menbahkan satu elemen di awal sebuah array
console.log(kegiatan)

kegiatan.pop("tidur") //pop menghapus elemen tarkhir
console.log(kegiatan)

kegiatan.shift("tahajjud") // unntuk mnghapus elemen di awal array dan mengembalikan nolai dari elemen ynag dihapus tersebut
console.log(kegiatan)

kegiatan[3]= "olahraga"
console.log(kegiatan)

kegiatan.splice(2,2)
console.log("splice", kegiatan) // menambah dan menghapus dan menggaanti elemen sebuah array

console.log("jumlah", kegiatan.length)