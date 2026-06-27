//Condição Aninhada


var idade = 15
console.log(`A sua idade é de ${idade} anos.`)
if (idade < 16) {
    console.log(`Não vota!`)
}
else if (idade < 18 || idade > 65) { // A expressão "||" significa "ou".
    console.log(`Voto opcional!`)
}
else{
    console.log(`Voto obrigatorio!`)
}