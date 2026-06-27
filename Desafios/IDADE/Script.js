function verificar() {
    var idade = Number(n1.value)
    var res = document.getElementById('res')
    if (idade < 16) {
        res.innerHTML = `Sua idade é de ${idade} Você nao pode votar!`
    }
    else if (idade < 18) {
        res.innerHTML = `Sua idade é de ${idade} Seu voto é Opcional!`
    }
    else if (idade <= 69) {
        res.innerHTML = `Sua idade é de ${idade} Seu voto é Obrigatório!`
    }
    else  {
        res.innerHTML = `Sua idade é de ${idade} Seu voto é Opcional!`
    }
}