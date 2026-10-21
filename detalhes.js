const URL_API = "https://fakestoreapi.com/products";

async function buscarProduto() {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    exibirMensagem("Produto não encontrado.");
    return;
  }

  try {
    const resposta = await fetch(`${URL_API}/${id}`);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const produto = await resposta.json();

    if (!produto || !produto.id) {
      exibirMensagem("Produto não encontrado.");
      return;
    }

    exibirDetalhesProduto(produto);

  } catch (error) {
    console.error(error);
    exibirMensagem(
      "Erro ao carregar os detalhes do produto. Tente novamente mais tarde."
    );
  }
}

function exibirDetalhesProduto(produto) {
  const containerDetalhe = document.getElementById("detalhe-produto");

  containerDetalhe.replaceChildren();

  const imagem = document.createElement("img");
  imagem.className = "detalhe-imagem";
  imagem.src = produto.image;
  imagem.alt = produto.title;

  const informacoes = document.createElement("div");
  informacoes.className = "detalhe-informacoes";

  const categoria = document.createElement("p");
  categoria.className = "detalhe-categoria";
  categoria.textContent = produto.category;

  const titulo = document.createElement("h2");
  titulo.className = "detalhe-titulo";
  titulo.textContent = produto.title;

  const preco = document.createElement("p");
  preco.className = "detalhe-preco";
  preco.textContent = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });

  const descricaoTitulo = document.createElement("h3");
  descricaoTitulo.className = "detalhe-subtitulo";
  descricaoTitulo.textContent = "Descrição";

  const descricao = document.createElement("p");
  descricao.className = "detalhe-descricao";
  descricao.textContent = produto.description;

  const avaliacao = document.createElement("p");
  avaliacao.className = "detalhe-avaliacao";

  if (produto.rating) {
    avaliacao.textContent =
      `★ ${produto.rating.rate} de 5 (${produto.rating.count} avaliações)`;
  } else {
    avaliacao.textContent = "Sem avaliações.";
  }

  const botao = document.createElement("button");
  botao.className = "botao-carrinho";
  botao.textContent = "Adicionar ao carrinho";

  botao.addEventListener("click", () => {
    adicionarAoCarrinho(produto);
  });

  informacoes.append(
    categoria,
    titulo,
    preco,
    descricaoTitulo,
    descricao,
    avaliacao,
    botao
  );

  containerDetalhe.append(imagem, informacoes);

  document.title = `${produto.title} - Minha Loja`;
}

function exibirMensagem(mensagem) {
  const containerDetalhe = document.getElementById("detalhe-produto");
  containerDetalhe.innerHTML = `<p>${mensagem}</p>`;
}

function adicionarAoCarrinho(produto) {
  alert(`${produto.title} foi adicionado ao carrinho!`);
}

buscarProduto();

function exibirMensagem(mensagem) {
  const containerDetalhe =
    document.getElementById("detalhe-produto");

  containerDetalhe.textContent = mensagem;
}

let quantidadeCarrinho = 0;

function adicionarAoCarrinho(produto) {
  quantidadeCarrinho++;

  const contador =
    document.getElementById("quantidade-carrinho");

  contador.textContent = quantidadeCarrinho;

  console.log("Produto adicionado:", produto.title);
}

buscarProduto();