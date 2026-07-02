let A = prompt("Digite o valor de A");
let B = prompt("Digite o valor de B");

if (Number(A) > Number(B)) {
    document.body.innerHTML = "<h1>A é maior que B</h1>";
} else {
    document.body.innerHTML = "<h1>A é menor que B</h1>";
}