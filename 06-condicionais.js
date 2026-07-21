// Condição É uma exigência um requisito Algo que precisa existir para que algo aconteça seja considerado como verdadeiro

// Faz as estruturas condicionais permitem que o programa tome decisões


// 1 - if/se simples


// if(condicao)
    // codigo


if (true){
    console.log("Seja bem vindo")
}

console.log("Depois do if")

// 2 - if... else - se/senao
// if (condicao){ 
// // codigo aqui
// }else{ 
//     //codigo aqui
// }


let idade = 21

if(idade >=18) {
    console.log("Voce e maior de idade")
}else{
    console.log("Voce e menor de idade")
}


let user = false
if (user === true){
    console.log("Seja bem vindo(a) Cristine")
}else{
    console.log("Usuario nao conectado")
}

// 3 - if .... else if - se / senao se
/*
if condicao {
// codigo 
}else if{
// codigo
}else if{
 // codigo}
}else if{
 // codigo
 }else{
// codigo)
}
*/

// serve para testar varaias condicoes
let nota = 10
if (nota < 5){
    console.log("reprovado")
}      else if(nota >= 5){
    console.log("media")
} else if (nota <= 8 ){
    console.log("bom")
}else{
    console.log(excelente)
}