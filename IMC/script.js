let peso = Number(prompt("digite o seu peso:"));
let altura = Number(prompt("digite sua altura:"));

let imc = peso / (altura * altura);

if (imc < 18.5){
    console.log("abaixo do peso");
} else if (imc < 25) {
    console.log("peso normal");
} else if (imc < 30) {
    console.log("sobrepeso");
} else {
    console.log("obesidade");
}