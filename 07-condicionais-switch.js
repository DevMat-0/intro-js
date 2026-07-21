// document.body.innerHTML = "testanado"
// switch/case
// O switch é mais organizado quando você precisa verificar se uma variável é igual a Um entre Vários Valores


/*

switch(condicao){
 case 1:
    // codigo do case 1

    case 2:
}


*/

let dia = 20

switch (dia) {
    case 14:
        document.body.innerHTML = "Terca-feira"
        break

        case 15: 
        document.body.innerHTML = "Quarta"
        break

        case 16:
            document.body.innerHTML = "Quinta"

            default: // Funciona como um plano B caso nenhuma das opções acima seja atendida
            document.body.innerHTML = "Data Invalida"


        
}