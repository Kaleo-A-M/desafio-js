// Condição Multipla

var day = new Date()
var dia = day.getDay()

switch (dia) {
    case 0:
        console.log(`Domingo`)
        break // Sempre Usar o "Break" para que o JS possa parar de ler o resto do "Switch"
    case 1:
        console.log(`Segunda`)
        break
    case 2:
        console.log(`Terça`)
        break
    case 3:
        console.log(`Quarta`)
        break
    case 4:
        console.log(`Quinta`)
        break
    case 5:
        console.log(`Sexta`)
        break
    case 6:
        console.log(`Sabado`)
        break
    default : 
        console.log(`[Erro] Dia invalido!`)
}