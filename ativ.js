
//ATIVIDADE 1---------------------------------------------------------------------------------------------------------------

//Criando Array
const lista = ["macarrão","arroz","carne","feijão"];

//Imprimindo Lista
console.log("Lista de Compras:");
console.log(`=> ${lista}`);

function verificItem(item){
    if(lista.includes(item)){
        console.log(`Item na lista:  ${item}`);
    }else{
        console.log(`Item não está na lista:  ${item}`);
    }
}

verificItem("arroz");   //esta na lista
verificItem("leite");   //nao esta na lista

//ATIVIDADE 2-------------------------------------------------------------------------------------------------------------
// Array de usuários
const usuarios = ["Pedro", "Aline", "Megumi"];

// Função que recebe um nome
function login(nomeDigitado) {
  // Verifica se o nome está no array
  if (usuarios.includes(nomeDigitado)) {
    console.log(`Bem-vindo, ${nomeDigitado}!`);
  } else {
    // Se não estiver
    console.log("Usuário não encontrado");
  }
}

//testando
login("Megumi");    // Saída: Bem-vindo, Megumi!
login("Fulana");    //Se nao estiver.

//ATIVIDADE 3----------------------------------------------------------------------------------------------------

const idades = [31, 24, 27, 33, 31, 32, 15]; //criando array
    function maioresDeIdade(idades) {
    const maiores = idades.filter(idade => idade >= 18);
    console.log(`Jogadores maiores de idade: ${maiores}`);
}

maioresDeIdade(idades); //testando 


//ATIVIDADE 4----------------------------------------------------------------------------------------------------

const times = ["Palmeiras", "Flamengo", "Corinthias", "Vasco", "Fortaleza"]; //4 Times

console.log(`Times Disponíveis: ${times}`); //Mostrar Times


console.log(`Total de Times:${times.length}`); //numero de  times

times.push("Real Madrid", "São Paulo"); //add ties

console.log(`Times Atualizados: ${times}`); //mostrar times atuais

console.log(`Total de Times Atualizado:${times.length}`); //numero de  times atuais



//ATIVIDADE 5-------------------------------------------------------------------------------------------------------------

const numeros = [1,2,3,4,5,6,7,8,9,10]; //add 10 numeros

//Verificando o 7
if(numeros.includes(7)){
    console.log(`Número 7 está no array!` );
}
else{
    console.log("Não possui esse número.");
}

//Numeros maiores que 5
const maior_5 = numeros.filter(num => num > 5); // filtrando times maiores que 10

console.log(`Maiores que cinco: ${maior_5}`);  //mostrar maiores