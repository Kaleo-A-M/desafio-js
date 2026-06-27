// Condição Aninhada


var agora = new Date() 
var hora = agora.getHours() // Serve para poder pegar a hora do seu Sistema
console.log(`Agora são extamente ${hora} horas.`)
if(hora < 12) {
    console.log(`Bom dia!`)
}
else if(hora <= 18) {
    console.log(`Boa Tarde!`)
}
else{
    console.log(`Boa noite!`)
}