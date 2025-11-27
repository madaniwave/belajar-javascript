let quote = `dia berkata "saya mau kepasar", 'begitu'`;
quote = "ok kalau 'begitu'"+ 'supaya' + 'bisa jadi';
// console.log(quote)

let harga = 2000;
let diskon = 20/100;

console.log(`anda mendapatkan diskon sebesar ${harga * diskon}`)

console.log(`anda mendapatkan diskon sebesar ${harga >=3000 ? harga * diskon: 0}`);

let narasi = 'saya \nsuka makan "roti"'
console.log(narasi);
narasi     ="saya \n'suka'makan roti"
console.log(narasi);

narasi = `saya 

'suka' makan "roti"`
console.log(narasi)



let sekolah = "SMA IT HSI"

console.log("startWith", sekolah.startsWith("SMA"));
console.log("startWith", sekolah.startsWith("IT",4));

let phoneNumber = "6282290011849";
phoneNumber = "628158228222";
console.log("Chek nomer", phoneNumber.startsWith("62"))
console.log("Kartu apa", phoneNumber.startsWith("822,2") ? "simpati":"gak tau")
console.log("Kartu apa",phoneNumber.startsWith("822") ? "simpati":"gak tau")

console.log("jumlah karakter", phoneNumber.length)

let nipHsi = "ARN182-10140";

console.log(`siapa dia ${nipHsi}`,nipHsi.startsWith("ARN") ? "ikhwan": "akhwat")

nipHsi = "ART221-1000"
console.log(`siapa dia ${nipHsi}`,nipHsi.startsWith("ART") ? "ikhwan": "akhwat")

//endwith
console.log("endWith NIP", nipHsi.endsWith("0"))

//slice << memecah string

console.log("slice", nipHsi.slice(0, 3))
//check adlah nomor handphoond 62822
let karakter_awal = phoneNumber.slice(0, 2)
console.log("karakter", karakter_awal)
console.log("Check nomor", karakter_awal === "62")

let awal_nip = nipHsi.slice(0,2)
console.log("awal_nip", awal_nip)

let teksPanjang = "ini adalah contoh teks yang sangat panjang"
console.log(teksPanjang.slice(0,10))
console.log(teksPanjang.slice(11))
console.log(teksPanjang.slice(-7))

//split menjadi array
let daftarBuah ="apel,jeruk,mangga,pisang";
let arrayBuah = daftarBuah.split(",");
//console.log(arrayBuah)

console.log(
    daftarBuah,
    arrayBuah,
     daftarBuah.length,
     arrayBuah.length);
console.log("----------------------------------")

let kataDasar = "SEPATU"
console.log(kataDasar.indexOf("A"));
console.log(kataDasar[3]);//sama dengan charAt
// console.log(kataDasar.charAt(3));
console.log("index daftarBuah", daftarBuah[3]);
console.log("index arrayBuah", arrayBuah[3]);

//replace

let pesan = "Saya suka kopi, kopi itu enak.";
console.log(pesan.replace("kopi", "teh")); // Output: Saya suka teh, kopi itu enak.
console.log(pesan.replaceAll("kopi", "teh")); // Output: Saya suka teh, teh itu enak.
// Pake Regex buat ganti semua dengan replace biasa:
// console.log(pesan.replace(/kopi/g, "teh")); 


