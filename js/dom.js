const tombol = document.getElementById("tombol-ubah")

console.log(tombol)

tombol.addEventListener("click", function(){
    const judul = document.getElementById("judul");

    const judulLama = "Belajar Javascript (.js)";
    const judulBaru = "judulnya sudah di ubah saat di klik"

    if (judul.textContent === judulLama) {
        judul.textContent = judulBaru;
        judul.style.color = "red";
    } else {
        judul.textContent = judulLama;
        judul.style.color = "blue";
    }
})
// judul.textContent = "judulnya sudah di ubah saat di klik";
// judul.style.color ="red"
// judul.style.background ="blue"

// const tombolLama = document.getElementById("tombol-lama");
// const tombolBaru = document.getElementById("tombol-baru");
// const judul = document.getElementById("judul");

// const judulLama = "Belajar Javascript External";
// const judulBaru = "Judulnya Sudah Diubah Saat Diklik";

// tombolBaru.addEventListener("click", function () {
//   judul.textContent = judulBaru;
//   judul.style.color = "red";
// });

// tombolLama.addEventListener("click", function () {
//   judul.textContent = judulLama;
//   judul.style.color = "blue";
// });

const listSantri = document.getElementById
("daftar-santri")

const tombolTambah = document.getElementById
("tambah-santri")
let urutan = 1;

tombolTambah.addEventListener("click",function (){
        const santriBaru = document.createElement("li");

        santriBaru.textContent = `Santri No. ${urutan}`;
        santriBaru.style.color ="skyblue"

        listSantri.appendChild(santriBaru);
        urutan++;
})




