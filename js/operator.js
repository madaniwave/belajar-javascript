// Apa yang akan dibandingkan / hitung

let hargabuku = 50000;
let jualbeli = 3;
let ongkir = 10000;

let totalbelanja = (hargabuku * jualbeli) + ongkir;

console.log("Hasil Total belanja", totalbelanja);

let angka = 10;
angka++;
console.log("angka setelah increment", angka)

let sisa_kue = 7 % 3;
console.log("sisa kue", sisa_kue);


//  operator asignmen

let x = 10;
let y = 30;

// x = y;
// x += y; // x = x + y;
// x = x - y;
// x -= y;

console.log("Nilai X: ",x,"Nilai Y: ",y)



let umur_budi = 20;
let umur_andi = 21;

console.log("apakah umur budi sama dengan 20", umur_budi ===20)
console.log("apakah andi lebih tua dari budi?", umur_andi > umur_budi)
console.log("apakah budi lebih tua dari andi?", umur_budi > umur_andi)
console.log("apakah andi lebih muda dari budi?", umur_andi < umur_budi)

console.log("apakah umur andi tidak sama dengan budi?", umur_andi !== umur_budi)

let punya_sim = true;
let umur_cukup = 17;

let boleh_menyetir = punya_sim && (umur_andi >= umur_cukup)

console.log("boleh nyetir?", boleh_menyetir)

// surat tilang diberikan kepada andi ketika tidak boleh menyetir

let surat_tilang = !boleh_menyetir;
//  - * + = -, - * - = +

console.log("surat tilang?", surat_tilang)

