// const myNumber = -1;

/*
se il numero è > 0
    positivo
altrimenti se il numero è uguale a 0
    zero
altrimenti 
    negativo
*/

// if (myNumber > 0) {
//   console.log("positivo");
// } else if (myNumber === 0) {
//   console.log("zero");
// } else {
//   console.log("negativo");
// }
//
// console.log("Dopo if");

const studentVote = 10;
//
/**
 * se il voto è maggiore di 5, allora è sufficiente
 * se il voto è maggiore di 8 allora è eccezzionale
 *
 *
 */
// if (studentVote > 5 && studentVote <= 8) {
//   console.log("sufficiente");
// } else if (studentVote > 8) {
//   console.log("eccezzionale");
// } else {
//   console.log("non sufficiente");
// }

// if (studentVote > 8) {
//   console.log("eccezzionale");
// } else if (studentVote > 5) {
//   console.log("sufficiente");
// }

// Chiedere all'utente due parole.
// Stampare la parola più lunga

// Raccolta dati: due varibaili con le due parole
// const parola1 = "ciao";
// const parola2 = "ok";
//
// // Esecuzione logica
// // calcolare le lunghezze di due parole
// const lunghezzaParola1 = parola1.length;
// const lunghezzaParola2 = parola2.length;
//
// /*
// se parola1 è più lunga della parola2
//     stampa parola1
// altrimenti se(la lunghezza  della parola1 è la stessa della lunghezza della parola2)
//     stampa "le parole hanno la stessa lunghezza"
// altrimenti
//     stampa parola 2
// */
//
// if (lunghezzaParola1 > lunghezzaParola2) {
//   console.log("Parola 1 è la più lunga", parola1);
// } else if (lunghezzaParola1 === lunghezzaParola2) {
//   console.log("Le parole hanno la stessa lunghezza");
// } else {
//   console.log("Parola 2 è la più lunga", parola2);
// }

//////////////////////////////////
// SCOPE DELLA VARIABILE //
/////////////////////////////////

// Variabile globale
// Raccolta dati
// const myNum = 5;
//
// // Esecuzione logica
// let result = "";
//
// if (myNum > 0) {
//   result = "positivo";
// } else if (myNum < 0) {
//   result = "negativo";
// } else {
//   result = "zero";
// }
//
// // Output
// console.log(result);

// Per ottenere numeri da 1 a 6
const randomNumber = Math.floor(Math.random() * 6) + 1;
console.log(randomNumber);
