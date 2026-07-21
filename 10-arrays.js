// Um array nada mais é do que uma estrutura de dados usada para armazenar vários valores em uma única variável 

// Cada aí tem organizado dentro da lista com uma posição específica que chama se de índice

const frutas = ["uva", "laranja",
"maca", "limao"]

// Ao invés De criar uma variável Para cada item utilizamos um array, representado por []

// mostrando a lista completa
console.log(frutas)

// pegando um item especifico da lista 
console.log(frutas[2])


// ao tentar acessqar um elemneto que nao existre na lista, ela nos retorna undefined
console.log(frutas[4])

// descobrindo o tamanho do array
console.log(frutas.length)

// iterando sobre o array
// conhecendo o for ... of
// for (const fruta of frutas){
//     console.log(fruta)
// }

// for (let index = 0; index < frutas.length; index++) {
//     const element = frutas[index];
//     console.log(element)
// }




// exemplo de dados aceitos por um array
const dados = [
    10,
    "Muquilanbi",
    true,
    { nome: "Mat"},
    [1 , 2, 3],
    undefined,
    null
]

console.log(dados)
console.log(dados[0])
console.log(dados[1])
console.log(dados[2])
console.log(dados[3])
console.log(dados[4])
console.log(dados[5])
console.log(dados[6])

 //manipulando valores de um array
 const pessoas = []


 // mostrando o array vazio
 console.log(pessoas)


 // 1 - Inserindo itens no array
// pessoas[2]= "ME"

// Adciona novos elementos ao final de um array e retorna o novo compriimento do array
pessoas.push("Samuel")
pessoas.push("Lego")
console.log(pessoas)

// 2 - renovendo itens de um array
// pop - remove o ultimo item da array
pessoas.pop()
console.log(pessoas)






/*
let pessoa = {
    nome: "MAt",
    idade: 21,
    altura: 185
}

let produto = {
    tipo: "tenis",
    modelo: "air force",
    tamanho: 42,
    cor: "branco","azul","preto",
    preco: 200.90,
    imagem: 
} */

