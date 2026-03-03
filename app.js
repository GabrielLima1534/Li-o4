let idade = Number(prompt("Qual é sua idade?"));


if (idade < 12){
    alert ("criança");
}
else if (idade < 18){
    alert ("adolescente");
}
else if (idade < 60){
    alert ("adulto");
}
else {
    alert ("idoso");
}

let mes = Number(prompt("Qual o mês?"));

switch (mes) {
    case 1:
        alert("Janeiro");
        break;
    case 2:
        alert("Fevereiro");
        break
    case 3:
        alert("Março");
        break;
    case 4:
        alert("Abril");
        break;
    case 5:
        alert("Maio");
        break;
    case 6:
        alert("Junho");
        break;
    case 7:
        alert("Julho");
        break;
    case 8:
        alert("Agosto");
        break;
    case 9:
        alert("Setembro");
        break;
    case 10:
        alert("Outubro");
        break;
    case 11:
        alert("Novmebro");
        break;
    case 12:
        alert("dezembro");
        break;
    
}