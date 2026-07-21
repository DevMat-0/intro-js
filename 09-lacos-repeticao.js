/* Um laço de repetição ou um loop é uma estrutura que 
  faz um bloco de código ser executado várias vezes */


  // pricipais lacos de repeticao
  /* 1 - for - utilizamos esse laco de repeticao
  quando sabemos quantas vezes desejamos  repetir algo

  for(inicio ; condicao; incremento ){}
  codigo */

  // comeca com 0 ; // funciona enquanto isso for verdadeiro; aumenta +1 a cada volta

  for(let i = 0; i < 5; i++)
{ 
console.log(i)
}

// exemplo de laco de repewticao com 
let numeroDaTabuada =  7
for(let i = 10; i  <= 1; i--)
{
    console.log(`${numeroDaTabuada} x ${i} = ${numeroDaTabuada * i}`)
}

// Tente fazer a tabua do set em vez de mostrar de 1 até 10
//



// 2 - Laço While = é um laço de repetição que executa um bloco de código 
// enquanto uma condição for verdadeira
// utilizamos um wyo enquanto quando você não sabe quantas vezes vai 
// precisar repetir 

// 1 - criar variável de controle
let i = 0
while (i < 5){
console.log(i)

// 2 - atualizar varialvel de controle
i++;
}

// exemplo em um sistema de login 
let senha = prompt("Digitee")

while(senha !== "1234"){
    senha = prompt("Senha Incorreta")
}

// 3 - do...while   - parecidpo com while, mas com Uma diferença importante no duo 
// o código sempre executa pelo menos uma vez antes do De verificar a condição

let numero = 1

do{
    console.log(numero)


    // 2 - atualizando a variavel de controle
    numero++
}while (numero < 2)


    let opcao 

    do{
        console.log("1 - Ver saldo")
        console.log("2 - Sair")

        opcao = 2

    }while(opcao !==2)
