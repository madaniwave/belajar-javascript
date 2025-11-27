//fuction
let namaDepan = "Budi";
let namaBelakang = "santoso"
let namaLengkap = `${namaDepan} ${namaBelakang}`;

// cara penulisan
// kebab-case
// function penjumlahan_sederhana(){} // tidak base
// 9 - 5;
function penjumlahan_sederhana(paramter){
    //value

}//snake_case
function penjumlahanSederhana(){} //camel case
function penjumlahanSederhana(){} //pascal case

function fullName  (namaDepan,namaBelakang){
    return `${namaDepan} ${namaBelakang}`;
}

console.log(fullName("Budi", "Santoso"));
console.log(fullName("Budi", "Budirto"));
console.log(fullName("Ajiz", "Abdurrahman"));

// challange

//function untuk membuat penjumlahan a+b

function penjumlahan(a,b){
    return a+b;
}

// menghitung nilai segitiga 1/2 x panjang x tinggi
// with default parameter value
function luasSegiTiga(panjang,tinggi,satuan = "cm"){
    return `${(1/2) *  panjang * tinggi} $(satuan)`;
}

console.log("penjumlahan", penjumlahan(100,30))
console.log("luasSegiTiga 1:", luasSegiTiga(200,50,"inch"));
console.log("luasSegiTiga", luasSegiTiga(90,50))

// format noemr hanphone 
// contoh input nya adalah "62 812 000", "62 813 111", "62 815828282"
// ekspektasinya, valuenya adalah nomor saja tanpa ada  spasi atau tanda baca

function formalPhoneNumber(phoneNumber){
    return phoneNumber
    .replaceAll(" ", "")
    .replaceAll("-", "")
    .replaceAll(".", "")
    ;
}

//teks.replace().replace().replaceAll()

console.log("", formalPhoneNumber("62 812 000"))
console.log("", formalPhoneNumber("62-812-000"))
console.log("", formalPhoneNumber("62 812000"))
console.log("", formalPhoneNumber("62 812          000  ."))
//output yang diinginankan adalah seperti 62812000

