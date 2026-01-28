// Es. Biglietto treno

console.log("Inserire quanti chilometri devi percorrere e la tua età.");

let num_km = prompt("Inserire quanti chilometri devi percorrere.");
console.log("Numero chilometri: " + num_km);
let eta = prompt("Inserire quanti anni hai.");
console.log("Età: " + eta);

console.log("\n\n");

let calc_km = (num_km * 0.21);
let prezzo = calc_km;

if (eta < 18) {
    let sconto = (calc_km * 0.20);
    prezzo = calc_km - sconto;
    console.log("Hai ottenuto uno sconto del 20%");
}
else if (eta > 65) {
    let sconto = (calc_km * 0.40);
    prezzo = calc_km - sconto;
    console.log("Hai ottenuto uno sconto del 40%");
}
    console.log("Prezzo: " + prezzo.toFixed(2) + "€");

console.log("\n");






