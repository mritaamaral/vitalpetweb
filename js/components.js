// a ideia destas funções assícronas em JS é para poder carregar o 
// header e o footer padrão em todas as páginas

async function carregarComponente(id, arquivo) { //exige dois parâmetros: id e o arquivo onde se encontra. o id é onde o componente será inserido e o arquivo é onde o devido HTML está

    const elemento = document.getElementById(id); 

    const resposta = await fetch(arquivo); //fetch indica a solicitação de um arquivo e o seu parâmetro é justamente aquele que se procura

    if (!resposta.ok) { //se esta solciitação der erro, há um tratamento 
        throw new Error(`Erro ao carregar ${arquivo}`);
    }

    const conteudo = await resposta.text(); //a resposta do fetch() recebida é armazenada em 'conteudo' como um texto

    elemento.innerHTML = conteudo; //insere-se aqui o HTML dentro do elemento buscado pelo fetch
}

//esta função tem o objetivo de organizar o carregamento dos componentes
async function carregarLayout() {
    try {
        await carregarComponente("header", "components/header.html");
        await carregarComponente("footer", "components/footer.html");

        inicializarMenu(); //neste try, ele chamará a função para carregar o cabeçalho, para enviar os devidos argumentos
        //além disso, chama-se também a função inicializarMenu(), estruturada no arquivo menu.js para também carregar o menu hambúrguer da header
    } catch (erro) {
        console.error("Erro ao carregar os componentes:", erro);
    }
}

carregarLayout();
