let valor = Number(prompt("digite um numero:"));

if (valor >= 100){
    let desconto = valor * 0.10;
    let total = valor -desconto;

    console.log("desconto:" + desconto);
    console.log("total; " + total);
}