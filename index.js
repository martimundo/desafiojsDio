console.log("******Listagem de Pontuação Esperada</br>*******");
console.log("Se XP for menor do que 1.000 = Ferro");
console.log("Se XP for entre 1.001 e 2.000 = Bronze");
console.log("Se XP for entre 2.001 e 5.000 = Prata");
console.log("Se XP for entre 5.001 e 7.000 = Ouro");
console.log("Se XP for entre 7.001 e 8.000 = Platina");
console.log("Se XP for entre 8.001 e 9.000 = Ascendente");
console.log("Se XP for entre 9.001 e 10.000= Imortal");
console.log("Se XP for maior ou igual a 10.001 = Radiante");
console.log("*************************************************");

let nomeHeroi = "Fenix";
let xpHeroi = 15000;
let nivel = "";

if (xpHeroi <= 1000) {
  nivel = "Ferro";
  console.log(`O Heroi ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
  nivel = "Bronze";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 2001 && xpHeroi <= 5000) {
  nivel = "Prata";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 5001 && xpHeroi <= 7000) {
  nivel = "Ouro";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 70001 && xpHeroi <= 8000) {
  nivel = "Platina";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 8001 && xpHeroi <= 9000) {
  nivel = "Ascendente";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 9001 && xpHeroi <= 10000) {
  nivel = "Imortal";
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
} else if (xpHeroi >= 10001) {
  nivel = 'Radiante'
  console.log(`O Heroi de nome ${nomeHeroi} esta no Nivel ${nivel}`);
}
