const e = require("express")

const email = 'juli@anaaabfgfaa  a  ab'
const senha = 'abc123'
let enviar = false


function tamanhoMaximo(){
    const tamanhoMaximo = email.length <= 30 ? true : false
    return tamanhoMaximo
}

function tamanhoMinimo(){
    const tamanhoMinimo = email.length >= 10 ? true : false
    return tamanhoMinimo
}


console.log(email.length)


if(tamanhoMaximo() && tamanhoMinimo()) {
    emailValido = true
    console.log(emailValido)
} else {
    emailValido = false
    console.log(emailValido)
}

const validarEmail = tamanhoMaximo() && tamanhoMinimo() ? true : false
console.log(validarEmail)




function verificarArroba(){
    const verificarArroba = [...email].includes('@')
    return verificarArroba

}


if (verificarArroba()) {
    console.log('email válido')
} else {
    console.log('falta o @')
}


function removerespacos() {
    const emailSeparado = [...email]
    const removerEspaço = emailSeparado.filter(letra => letra !== ' ')
    const juntar = removerEspaço.join('')
    console.log(juntar.length)
    return juntar
}


console.log(removerespacos())




// const emailValidado = verificarArroba() && tamanhoMaximo() && tamanhoMinimo() ? true: false

// emailValidado ? enviar = true : enviar = false

// console.log(enviar)







