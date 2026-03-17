let titulo = document.getElementById('ti')
let tex = document.getElementById('tex')
let con = 0
function prox() {
    con++
    if(con == 0){
        titulo.innerText = 'Qualidade Garantida'
        tex.innerHTML = 'Trabalhamos com ingredientes frescos e selecionados para garantir lanches sempre saborosos e bem preparados. Cada pedido é feito com cuidado para entregar qualidade do começo ao fim.'
    }if(con == 1){
        titulo.innerText = 'Preparo Rápido'
        tex.innerHTML = 'Sabemos que a fome não espera! Por isso, preparamos seu pedido na hora com rapidez e organização, mantendo sempre o sabor e a qualidade que você merece.'   
    }if(con == 2){
        titulo.innerText = 'Sabor Incomparável'
        tex.innerHTML = 'Nossos lanches são preparados com receitas especiais e combinações pensadas para oferecer uma experiência deliciosa a cada mordida.'   
    }if(con == 3){
        titulo.innerText = 'Atendimento Amigável'
        tex.innerHTML = 'Aqui você é sempre bem recebido. Nosso atendimento é rápido, atencioso e feito para proporcionar a melhor experiência possível.'  
        con = -1
    }
}

