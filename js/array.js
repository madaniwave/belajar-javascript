// 1. Array kosong
let namaKosong = []
console.log(namaKosong,typeof namaKosong)// ouput:[]

let namaBuah =["Apel","Jeruk","Mangga","Pisang"];
console.log(namaBuah)

let nilai = [100,89,88,1999,-1,0];
console.log(nilai)

let campuran = ["Budi",100,null,true,false,undefined]
console.log(campuran)

let natriks = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

console.log(natriks)
//cara mengambil value di array

let kataMutiara = "Tidur itu lebih baik daripada begadang";
console.log("karakter ke 10", kataMutiara[0])

console.log("Nama buah pertama:", namaBuah[0]);

//menghitung jumlah value dalam array
console.log("Jumlah", namaBuah.length)

//value assigment di array
namaBuah[1] ="Buah Naga"
console.log(namaBuah)

// menambah value array 
let hari =["Senin","Selasa","Rabu","Kamis"];
console.log("hari",hari)
//menambah dari index akhir 
hari.push("Jumat","sabtu")
console.log(hari)
// menambah index dari awal
hari.unshift("Ahad")
console.log(hari)
//menghapus value array

// hapus dari index awal
hari.pop();
console.log("hapus dari index pertama", hari)

//hapus dari index awal
hari.shift();
console.log("Hapus dari index awal",hari)

//hapus dari tengah (index tertentu dan jumlah tertentu)
hari.splice(1,2);
console.log("splice",hari)

//mengambil sebagian 
let hariBelajar = hari.slice(2,4);
console.log(hariBelajar);

//index of itu dihitung dari awal
//lofin
//kalau mau ganti kestring menggunakan join
//mengganti dari string ke array menggunakan spilt
//menggunakan 2 atau lebih dari array mengunakan anka concat

//mengganti array menjadi string dengan join{}
const namaBuah = "Apel,Mangga,Jeruk,Pisang"
const buahBuahan = namaBuah.split(",")
console.log("Nama Buah:", namaBuah)

console.log("Buah Array:",buahBuahan)

let Hari = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Ahad"]
console.log("hari Array",Hari)

let hariHari = Hari.join(",")


