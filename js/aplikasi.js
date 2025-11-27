// untuk mendefinisikan variable, kita menggunakan nama let,const,var
// <script src"./aplikasi.js"></script>

// Buat variable let nama ,const kelas, var alamt



let nama ="ihza"
let kelas ="11"
var alamat="bekasi"


function printDetail(){
    let nama ="budi"
    var alamat ="jogja"

    console.log("printDetail", nama, "Alamat", alamat);
}

console.log(nama, kelas, alamat);
printDetail();

const parents = {
    father: "budi",
    mom: "wati",
    children: "10"

}


console.log(typeof "budi"); // Ouput: "string"
console.error(typeof 123); // Ouput: "number"
console.log(typeof true); // Ouput: "boolean"
console.log(typeof undefined); // Ouput: "undefined"
console.log(typeof parents, parents); // Ouput: "object"
console.log(typeof nama); // Ouput: "undefined"