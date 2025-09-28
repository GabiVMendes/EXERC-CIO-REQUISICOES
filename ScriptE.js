/* Primeiro passo: cadastrar alunos */

/* POST */

//Criando um aluno
class Aluno{
    constructor(nome, turma, matricula, id){
        this.nome= nome;
        this.turma = turma;
        this.matricula = matricula;
        this.id = id;
    }
}

//Criação e retorno da div com as informações do aluno, transformando o Aluno em div
const criarDivAluno = (aluno) =>{
    //criou a div:
    const divAluno = document.createElement("div");
    divAluno.className = "aluno";

    //criando elementos da div
    const id = document.createElement("p");
    id.innerText = "Id: " + aluno.id;
    const nome = document.createElement("p");
    nome.innerText = "Nome: " + aluno.nome;
    const turma = document.createElement("p");
    turma.innerText = "Turma: " + aluno.turma;
    const matricula = document.createElement("p");
    matricula.innerText = "Matrícula: " + aluno.matricula;


    //botão deletar
    const botaoDelete = document.createElement("button");
    botaoDelete.innerText = "Deletar";
    botaoDelete.addEventListener("click", async () =>{
        await fetch(`https://tech4me-alunos.fly.dev/alunos/${aluno.id}`, {
            method: "DELETE"
        });
        alert("Aluno deletado com sucesso!");
    });

    //colocando elementos da div na div
    divAluno.appendChild(id);
    divAluno.appendChild(nome);
    divAluno.appendChild(turma);
    divAluno.appendChild(matricula);
    divAluno.appendChild(botaoDelete);

    return divAluno;
}

//Cadastro do aluno (converter para a class): pega os valores do form e transforma no objeto o aluno
const criarAluno = (idNome, idTurma, idMatricula) =>{
    //Pega os valores do form 
    const nome = document.getElementById(idNome).value; 
    const turma = document.getElementById(idTurma).value;
    const matricula = document.getElementById(idMatricula).value;
    //Cria o aluno
    const aluno = new Aluno (nome, turma, matricula);
    //Devolve o objeto aluno com as informações prontas para serem usadas no código
    return aluno;
}

//Percorre toda a lista e adiciona dentro da li
//Essa função pega todos os alunos que já estão cadastrados e mostra na tela dentro de uma lista
const exibirAlunos = (listaAlunos) => {
    //Pega a ul do HTML onde os alunos vão aparecer
    const ulListaAlunos = document.getElementById("lista-alunos");
    //Limpa a ul para não duplicar os alunos, não aparecer de novo
    ulListaAlunos.innerText= "";
    //Percorre a lista de alunos e cria uma li para cada aluno
    listaAlunos.forEach(aluno =>{
        //Cria a li
        const liAluno = document.createElement("li");
        //Coloca a div do aluno dentro da li
        liAluno.appendChild(criarDivAluno(aluno));
        //Coloca a li dentro da ul
        ulListaAlunos.appendChild(liAluno);
    });
} 

//Exibir alunos pesquisados
const exibirAlunosPesquisa = (listaPesquisa) => {
    const ulListaPesquisa = document.getElementById("lista-pesquisa");
    ulListaPesquisa.innerText="";
    listaPesquisa.forEach(aluno =>{
        const liPesquisa = document.createElement("li");
        liPesquisa.appendChild(criarDivAluno(aluno));
        ulListaPesquisa.appendChild(liPesquisa);
    });
}

//Faz uma requisição de cadastro no banco de dados (API)
const requisicaoPost = async (aluno) => {
    await fetch ("https://tech4me-alunos.fly.dev/alunos", {
        method:"POST",
        body: JSON.stringify(aluno),//Json.stringfy: transforma um valor (no caso o objeto) em uma string no formato JSON
        headers: {
            "Content-Type":"application/json"
        }
    });
    alert("Aluno cadastrado com sucesso!");
};

/* Este conjuntto de códigos, "requisicaoPost", está executando uma Promisse, que é um objeto que representa a execussão de uma operação assíncrona. A operação assíncrona  inicia de forma involuntária e sem interromper o fluxo principal da execução, melhorando a responsividade e a eficiência de aplicações e sistemas.
O async é uma palavra-chave para declarar uma operação assíncrona, que retorna uma Promisse, dessa forma o valor retornado da operação, será executado de forma oculta -> Uma promisse.
Como complemento, o await serve para pausar uma função até que a operação assíncrona seja consluída. Por isso o async e o await andam juntinhos :)  */



//Obtem todos alunos cadastrados e retorna uma lista (ou não -> promise)
const requisicaoGet = async () => {
    document.getElementById("carregando").innerText = "Carregando...";
    let response = await fetch("https://tech4me-alunos.fly.dev/alunos"); //Lista dos alunos em JSON
    const listaAlunos = await response.json(); //Agora a lista tem valor em js

    document.getElementById("carregando").innerText = " ";
    
    console.log(listaAlunos);
    
    return listaAlunos;
};

//Obtem todos os alunos cadastrados e retorna uma lista (ou não -> promise) para a pesquisa
const requisicaoGetPesquisa = async () => {
    document.getElementById("carregando-pesquisa").innerText = "Carregando...";
    let response = await fetch("https://tech4me-alunos.fly.dev/alunos"); //Lista dos alunos em JSON
    const listaPesquisa = await response.json(); //Agora a lista tem valor em js

    document.getElementById("carregando-pesquisa").innerText = " ";
    
    console.log(listaPesquisa);
    
    return listaPesquisa;
};

//Atualizando os alunos pelo id 
const requisicaoPut = async (id, alunoAtualizado) =>{
    await fetch(`https://tech4me-alunos.fly.dev/alunos/${id}`, {
        method: "PUT",
        body: JSON.stringify(alunoAtualizado),
        headers: {
            "Content-Type": "application/json"
        } 
    });
    alert("Aluno atualizado com sucesso!");
}

/*
//Quando clicar no botão cadastro dentro do form, essa ação vai eviar o aluno para a lista
document.getElementById("cadastro-alunos").addEventListener("submit", (evento) =>{
    evento.preventDefault();//é um método que impede que a ação padrão de um evento ocorra, como o redirecionamento de um link ou a recarga de uma página ao submeter um formulário
    const aluno = criarAluno("nome", "turma", "matricula");
    requisicaoPost(aluno);
});*/

document.getElementById("cadastro-alunos").addEventListener("submit", (evento) =>{
    evento.preventDefault();
    const aluno = criarAluno("nome", "turma", "matricula");
    requisicaoPost(aluno);
    document.getElementById("cadastro-alunos").reset(); //Limpa o formulário após o cadastro
});

//Quando clicar no botão cadastro exibir
document.getElementById("exibir-alunos").addEventListener("click", async () =>{
    listaAlunos = await requisicaoGet();
    exibirAlunos(listaAlunos);
});

//Quando clicar no botão atualizar irá atualizar pelo id
document.getElementById("atualizar-alunos").addEventListener("submit", (evento) =>{
    evento.preventDefault();
    const aluno = criarAluno("nomeAtualizado", "turmaAtualizada", "matriculaAtualizada");
    const id = document.getElementById("idAluno").value;
    requisicaoPut(id, aluno);
});

//Pesquisar Alunos, parecido com o exibir alunos
document.getElementById("botao-pesquisar").addEventListener("click", async () =>{

    //Retorna os valores do input
    const pesquisarAluno = document.getElementById("pesquisar-aluno").value.toLowerCase(); // toLowerCase: retorna o valor da string e transforma todas as letras em minúsculas
    if(!pesquisarAluno){ //Se o pesquisarAluno estiver vazio, não faz a requisição
        alert("Por favor, digite um nome ou matrícula para pesquisar!");
        return;
    }
    
    const listaPesquisa = await requisicaoGetPesquisa(); // retorna a lista de alunos

    //Filtrar a lista de alunos por nome ou matrícula
    const resultadoPesquisa = listaPesquisa.filter(aluno =>
        //Está buscando o aluno ("aluno") depois ele pelo seu nome ("aluno.nome") e transformando em minúsculo para comparar com o que foi digitado
        aluno.nome.toLowerCase().includes(pesquisarAluno) // includes: determina se uma string pode ser encontrada dentro de outra string, retornando true ou false
        //Agora, está buscando o aluno ("aluno") depois ele pela sua matrícula ("aluno.matricula") e transformando em minúsculo para comparar com o que foi digitado
        || String(aluno.matricula).toLowerCase().includes(pesquisarAluno));

        //Mostrar o resultado da Pesquisa
        exibirAlunosPesquisa(resultadoPesquisa);

        if (resultadoPesquisa.length === 0){ //length: propriedade que retorna o tamanho de uma string ou o número de elementos em um array, "===" verifica se os valores são iguais e do mesmo tipo(ex: string e string)
            alert("Digite um nome ou matrícula válido!");
        }

});

