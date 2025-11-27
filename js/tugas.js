let a = 15;
let b = 4;

let penjumlahan = a + b;
let pengurangan = a - b;
let perkalian = a * b;
let pembagian = a / b;
let sisabagi = a % b;
let pangkat = a ** b;

console.log("diketahui :,7 pi dit")

console.log("a + b =", penjumlahan)
console.log("a - b =", pengurangan);
console.log("a * b =", perkalian);
console.log("a / b =", pembagian);
console.log("a % b =", sisabagi);
console.log("a ** b =", pangkat);

let jarijari = 7;
let pi = 3.13149;
let luaslingkaran = pi * ("jarijari **2");
console.log("luas lingkaran", luaslingkaran)

let score = 100;
score += 50;
score -= 25;
score *= 2;
score /= 4;
score %= 30;

console.log("score akhir:", score);

let lantai = 5;
console.log("angka setelah ini:", lantai)
lantai++;
++lantai;
lantai--;
--lantai;
console.log("angka setelah ini:", lantai)


let nilaiMatematika = 85;
let nilaiBahasaIndonesia = 78;
let nilaiIPA = 92;
let nilaiMinimal = 75;

let lulusMatematika = nilaiMatematika >= nilaiMinimal
let lulusBahasaIndonesia = nilaiBahasaIndonesia >= nilaiMinimal
let lulusIPA = nilaiIPA >= nilaiMinimal
let lulusSemuaMapel = lulusMatematika && lulusBahasaIndonesia && lulusIPA
let adayanglulus = lulusMatematika || lulusIPA || lulusBahasaIndonesia;

console.log("lulus Matematika:", lulusMatematika);
console.log("Lulus Bahasa Indonesia:", lulusBahasaIndonesia);
console.log("Lulus IPA:", lulusIPA);
console.log("Lulus Semua Mapel:", lulusSemuaMapel);
console.log("Ada yang lulus:", adayanglulus);



let password = "JavaScript123";
let panjangPassword = password.length;
let panjangcukup = 8;
let tidakterlalu = 20;
let passwordvalid =  panjangPassword >= panjangcukup && tidakterlalu >= panjangPassword

console.log("password valid:",passwordvalid)


let nama = "Warrior";
let level = 10;
let baseHP = 100;
let baseAttack = 25;
let baseDefense = 15;

let totalHP = baseHP + (level * 10);
let totalAttack = baseAttack + (level * 3);
let totalDefense =  baseDefense + (level * 2);
let combatPower = (totalHP + totalAttack + totalDefense) * level

let rank =  combatPower >= 2000 ? "S" : combatPower >= 1500 ? "A" : combatPower >= 1000 ? "B" : "C"
console.log(`=== ${nama} Level ${level} ===`);
console.log("HP:", totalHP);
console.log("Attack:", totalAttack);
console.log("Defense:", totalDefense);
console.log("Combat Power:", combatPower);
console.log("Rank:", rank);

let player1HP = 120;
let player1Attack = 30;
let player1Name = "Daffa";

let player2HP = 100;
let player2Attack = 35;
let player2Name = "Harun";

console.log("=== BATTLE START ===");

player2HP -= player1Attack;
console.log(`${player1Name} menyerang ${player2Name} sebesar ${player1Attack} damage!`);
console.log(`${player2Name} HP tersisa: ${player2HP}`);

player1HP -= player2Attack;
console.log(`${player2Name} menyerang ${player1Name} sebesar ${player2Attack} damage!`);

console.log(`${player1Name} HP tersisa: ${player1HP}`);

let pemenang =  player1HP > player2HP ? player1Name : player2HP > player1HP ? player2Name : "Draw"

console.log(`=== PEMENANG: ${pemenang} ===`);

let angka = 15;
let isGenap = angka % 2 === 0
let statusGanjilGenap = isGenap ? "Genap" : "ganjil"; "ganjil"
let isKelipatanTiga = angka % 3 === 0 // namanya fizz
let isKelipatanLima = angka % 5 === 0 // namanya buzz
let isKelipatanTigaDanLima = isKelipatanTiga && isKelipatanLima; true
let hasilFizzBuzz = isKelipatanTigaDanLima ? "FizzBuzz" : isKelipatanTiga ? "Fizz" : isKelipatanLima ? "Buzz" : angka;

console.log(`Angka: ${angka}`);
console.log(`Status: ${statusGanjilGenap}`);
console.log(`FizzBuzz: ${hasilFizzBuzz}`);

let hargaAsli = 250000;
let isMember = true;
let jumlahBeli = 3;

let persenDiskon = !isMember? 0: 
jumlahBeli === 1 ? 5 :
jumlahBeli <= 3 ? 10:
jumlahBeli >= 2 && jumlahBeli <= 3 ? 10 : 15;

let nominalDiskon = (hargaAsli * persenDiskon)/ 100; 
let hargaSetelahDiskon = hargaAsli - nominalDiskon;

console.log(`Harga Asli: Rp ${hargaAsli}`);
console.log(`Status Member: ${isMember ? "Ya" : "Tidak"}`);
console.log(`Jumlah Item: ${jumlahBeli}`);
console.log(`Diskon: ${persenDiskon}% (Rp ${nominalDiskon})`);
console.log(`Harga Final: Rp ${hargaSetelahDiskon}`);

console.log(`Harga Asli: Rp ${hargaAsli}`); // Rp 250000
console.log(`Status Member: ${isMember ? "Ya" : "Tidak"}`); // Ya
console.log(`Jumlah Item: ${jumlahBeli}`); // 3
console.log(`Diskon: ${persenDiskon}% (Rp ${nominalDiskon})`); // 10% (Rp 25000)
console.log(`Harga Final: Rp ${hargaSetelahDiskon}`); // Rp 225000


let umur = 20;
let batasUmur = 18;
let bisaBerkendara = (umur >= batasUmur);

let poin = 100;
poin += 50;

let x = 10;
let y = x++; // y = 10, x = 11
let z = ++x; // x = 12, z = 12
console.log("x:", x, "y:", y, "z:", z);

let hasil = 10 + (5 * 2);




