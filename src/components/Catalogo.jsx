import { useState } from "react";
import { useLoja, urlImagem, linkWpp, registrarSelecao, registrarContato } from "../data/loja";
import { useCarrinho } from "../context/CarrinhoContext";
import "./Catalogo.css";

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function animarProduto(imagem) {
  const destino = document.getElementById("botao-carrinho");

  if (
    !imagem ||
    !destino ||
    !imagem.animate ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const origem = imagem.getBoundingClientRect();
  const posicao = destino.getBoundingClientRect();

  const copia = imagem.cloneNode(true);

  copia.setAttribute("aria-hidden", "true");

  copia.className = "produto-animacao";

  Object.assign(copia.style, {
    top: `${origem.top}px`,
    left: `${origem.left}px`,
    width: `${origem.width}px`,
    height: `${origem.height}px`,
  });

  document.body.appendChild(copia);

  const x = posicao.left + posicao.width / 2 - (origem.left + origem.width / 2);

  const y = posicao.top + posicao.height / 2 - (origem.top + origem.height / 2);

  const animacao = copia.animate(
    [
      {
        transform: "translate(0, 0) scale(1)",
        opacity: 1,
      },
      {
        transform: `translate(${x}px, ${y}px) scale(0.1)`,
        opacity: 0.4,
      },
    ],
    {
      duration: 850,
      easing: "ease-in-out",
    },
  );

  animacao.finished
    .then(() => {
      destino.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.2)" },
          { transform: "scale(1)" },
        ],
        {
          duration: 400,
          easing: "ease-in-out",
        },
      );
    })
    .catch(() => {})
    .finally(() => copia.remove());
}

function Catalogo() {
  const { produtos, categorias: categoriasLoja, configuracoes } = useLoja();
  const categorias = ["Todos", ...categoriasLoja];
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");

  const { adicionarProduto, produtoSelecionado } = useCarrinho();

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeCategoria =
      !categorias.includes(categoria) || categoria === "Todos" || produto.categoria === categoria;

    const correspondeBusca = normalizarTexto(produto.nome).includes(
      normalizarTexto(busca.trim()),
    );

    return correspondeCategoria && correspondeBusca;
  });

  function selecionarProduto(evento, produto) {
    if (produtoSelecionado(produto.id)) return;

    const imagem = evento.currentTarget.querySelector("img");

    adicionarProduto(produto);
    registrarSelecao(produto.id);
    animarProduto(imagem);
  }

  return (
    <section className="catalogo" id="catalogo">
      <h2>Conheça nossos produtos</h2>

      <div className="filtros">
        <input
          type="search"
          className="filtro-busca"
          placeholder="Buscar produto pelo nome..."
          aria-label="Buscar produto"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />

        <div className="categorias">
          {categorias.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={categoria === item}
              className={categoria === item ? "categoria ativa" : "categoria"}
              onClick={() => setCategoria(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="produtos-catalogo">
        {produtosFiltrados.map((produto) => (
          <button
            type="button"
            className={
              produtoSelecionado(produto.id) ? "produto selecionado" : "produto"
            }
            key={produto.id}
            aria-disabled={produtoSelecionado(produto.id)}
            onClick={(evento) => selecionarProduto(evento, produto)}
          >
            <img
              src={urlImagem(produto.imagem)}
              alt={produto.nome}
              loading="lazy"
            />

            <div className="produto-conteudo">
              <div className="produto-informacoes">
                <span>{produto.categoria}</span>
                <h3>{produto.nome}</h3>
              </div>

              <span className="produto-seta" aria-hidden="true">
                {produtoSelecionado(produto.id) ? "✓" : "↗"}
              </span>
            </div>
          </button>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <div className="catalogo-vazio">
          <p>Nenhum produto encontrado.</p>

          <button
            type="button"
            onClick={() => {
              setBusca("");
              setCategoria("Todos");
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}

      <a
        className="catalogo-projeto"
        href={linkWpp(configuracoes, "Olá! Gostaria de desenvolver um projeto personalizado com a GravaPrime.")}
        onClick={registrarContato}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div>
          <h3>Não encontrou pronto? A gente cria.</h3>

          <p>Desenvolvemos projetos exclusivos, feitos sob medida para você.</p>
        </div>

        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

export default Catalogo;
