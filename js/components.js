
async function carregarComponente(id, arquivo) {
    const elemento = document.getElementById(id);

    const resposta = await fetch(arquivo);

    if (!resposta.ok) {
        throw new Error(`Erro ao carregar ${arquivo}`);
    }

    const conteudo = await resposta.text();

    elemento.innerHTML = conteudo;
}

async function carregarLayout() {
    try {
        await carregarComponente("header", "components/header.html");
        await carregarComponente("footer", "components/footer.html");

        inicializarMenu();

    } catch (erro) {
        console.error("Erro ao carregar os componentes:", erro);
    }
}

carregarLayout();
