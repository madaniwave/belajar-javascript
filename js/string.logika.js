//menggabungkan variable string/number

let nama_depan = "Muhammad"
let nama_belakang = "faqih"
let umur = "20"
let nama_lengkap = nama_depan + " " + nama_belakang; // cara pertama 
console.log ("cara 1: ", nama_lengkap)

// template literal
nama_lengkap = `${nama_depan}    ${nama_belakang}`;

console.log("cara 2: ", nama_lengkap)

nama_lengkap = `${nama_depan}  ${nama_belakang}  umur ${umur}`;

console.log("cara 3: ", nama_lengkap, typeof nama_lengkap);

console.log("umur");
// single dan double quote


console.log("------------------tertany------------------")

let usia = 11;

//cara penulisan logika ? "benar": "salah"; //cara pertama

let isbalita = usia <= 5 ? "balita": "remaja";
let isdewasa = usia >= 18 ? "dewasa": "anak-anak";
// let kelompok = usia >= 5 
// ? "balita"
// : usia >= 11
// ? "anak-anak"
// : usia <= 12
// ? "remaja"
// : usia >= 18
// ? "dewasa"
// : usia >= 59
// ? "tua"
// : usia >= "tua banget";


console.log("isbalita:", isbalita)
console.log("isdewasa:", isdewasa)
// console.log("kelompok", kelompok)

let kondisi = undefined; //undefined/null/0/false
let hasil = kondisi && "ada";

console.log("hasil")