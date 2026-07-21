// Uma função é um bloco de código reutilizável 
// executa uma tarefa específica 
// Funções são chamadas barra invocadas


// function nomeDaFuncao(){
// // codigo de fiuncao

// }



// 1 - criando funcao
function saudacao () {
    document.body.innerHTML = "ola bem vindo"
    
}

// 2 - para a funcao funcionar/executar, precisamos chama-la/invocar 
saudacao()


// funcao com parametros 
function cumprimento(nome){

// O sinal de + está sendo usado para conectar (Unir/juntar) o texto de 
// boas vinda a contexto do parâmetro nome
document.body.innerHTML = "Ola " + nome

}
// chamando/invocando uma função com parametro
cumprimento(" Rodriguez")


//exemmplo  de uma aplicacao
let user = true
if (user === true){
cumprimento("pugh")
}else{
    document.body.innerHTML = "Credenciais invalidas"
}

// Outros exemplos de funcoes com parametros
function soma(a,b){
    document.body.innerHTML = a + b
}

soma(8,5)
soma("Ola, Luis")

function multiplicar(a, b){
    // verifica se o valor do parametro A foi informado
    if (a === undefined){ 
        document.body.innerHTML = " Por favor, digite o valor do numero A"
        return
}
    // verifica se o valor do parametro B foi informado
    if (b === undefined){ 
        document.body.innerHTML = " Por favor, digite o valor do numero B"
        return

}
// O typeof é um operador javascript Que serve para descobrir o tipo de um valor ou uma variável 
// O operador !==(diferente) avaliar se o elemento é diferente do tipo e valor
if (typeof a !== "number"){
document.body.innerHTML =" O valor precisa ser um número "
return
}
if (typeof b !== "number"){
return
document.body.innerHTML = "valor de B precisa ser um número"
return

}
// number - É uma função usada para converter valores para números
// isNann - é uma função que serve para verificar se o valor é Nan(Not a Number)
if (Number.isNaN(a)){
    document.body.innerHTML = "Numero Invalido"
    return
}

if (Number.isNaN(b)){
    document.body.innerHTML = "Numero Invalido"
    return
}
//`` = Template literais
document.body.innerHTML = `O resultado da multiplicacao entre ${a} e ${b} é igual ${a * b}`

}


    
// multiplicar(5, 2)
multiplicar(a = 3.14, b = 5)