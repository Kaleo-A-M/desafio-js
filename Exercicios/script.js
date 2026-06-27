function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        //bom dia
        img.src = 'imagens/dia.jpg'
        document.body.style.background = '#ffdd0087'  
    }
    else if ( hora >= 12 && hora < 18) {
        // boa tarde
        img.src = 'imagens/tarde.jpg'
        document.body.style.background = '#fe9d00c5'  
    }
    else{
        //boa noite
        img.src = 'imagens/noite.jpg'
        document.body.style.background = '#002e4bc5'      
    }
}
