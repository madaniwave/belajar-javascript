// getElementByid
// getElementByClass
// getElementByTagname
// queryselector

// getElementByClass >> menghasikan array
let nilai = document.getElementsByTagName("span") //menghasilkan array

let nilaiSelector = document.querySelector("span") // single object

console.log("getElementsByTagName", nilai);
// console.log("querySelector 1", nilaiSelector)

let title = document.querySelector("h2")
let nama = document.querySelector("div.info")
let alamat = document.querySelector("p span.info");
// let keterangan = document.querySelector("p>div> span.info")

// console.log("querySelector 2:title", title)
// console.log("querySelector 3:nama", nama)
// console.log("querySelector 4:alamat", alamat)

title.textContent = "judul baru"
nama.textContent = "nama baru"
alamat.textContent = "alamat baru"

for (let index = 0; index < nilai.length; index++) {
    //nilai[index.]text.content = `ini index ke${index}`
    nilai[index].innerHTML = `<strong><i>ini index ke${index}</i></strong>`
}

//keterangan.textContent = "keterangan baru"

//integer,string,object

//loop
//for(insiasi;kondisi;iterasi)
//inisiasi ; mulai dari angka berapa
//kondisi ; mengecek kapan harus berjalan atau berhenti proses perputaran.jika true maka lanjut, jika
//  false maka berhenti
//iterasi ; bagaimana kita melangkahnya , apakah satu persatu atukah dalam jumlah tertentu
//nilai[0].textContent = "ini index ke 0"
//nilai[1].textContent = "ini index ke 1"
//nilai[2].textContent = "ini index ke 2"


