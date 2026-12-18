import { useEffect, useRef } from "react";
import { useCarrinho } from "../context/CarrinhoContext";
import { useLoja, linkWpp, urlImagem, registrarOrcamento } from "../data/loja";
import "./ModalOrcamento.css";

function ModalOrcamento({ aberto, fechar }) {
  const modalRef = useRef(null);
  const { configuracoes } = useLoja();

  const { carrinho, removerProduto, limparCarrinho } = useCarrinho();

  useEffect(() => {
    const modal = modalRef.current;

    if (!modal) return;

    if (aberto && !modal.open) {
      modal.showModal();
    } else if (!aberto && modal.open) {
      modal.close();
    }
  }, [aberto]);

  const listaProdutos = carrinho
    .map((produto) => `• ${produto.nome}`)
    .join("\n");

  const mensagem =
    `Olá! Vim pelo site da GravaPrime e gostaria de orçar os seguintes produtos:\n\n` +
    `${listaProdutos}\n\n` +
    `Gostaria de mais informações sobre valores e personalização.`;

  const linkWhatsApp = linkWpp(configuracoes, mensagem);

  return (
    <dialog
      ref={modalRef}
      className="orcamento"
      aria-labelledby="titulo-carrinho"
      onClose={fechar}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          fechar();
        }
      }}
    >
      <div className="conteudo">
        <div className="cabecalho">
          <h2 id="titulo-carrinho">Meu orçamento</h2>

          <button
            type="button"
            className="modal-fechar"
            aria-label="Fechar orçamento"
            onClick={fechar}
          >
            ×
          </button>
        </div>

        {carrinho.length === 0 ? (
          <div className="carrinho-vazio">
            <p>Nenhum produto selecionado.</p>

            <button type="button" onClick={fechar}>
              Continuar explorando
            </button>
          </div>
        ) : (
          <>
            <div className="carrinho-lista">
              {carrinho.map((produto) => (
                <div className="carrinho-item" key={produto.id}>
                  <img
                    src={urlImagem(produto.imagem)}
                    alt={produto.nome}
                  />

                  <div className="carrinho-informacoes">
                    <h3>{produto.nome}</h3>
                    <span>{produto.categoria}</span>
                  </div>

                  <button
                    type="button"
                    className="carrinho-remover"
                    aria-label={`Remover ${produto.nome}`}
                    onClick={() => removerProduto(produto.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="modal-rodape">
              <p>{carrinho.length} produto(s) selecionado(s)</p>

              <a
                className="carrinho-enviar"
                href={linkWhatsApp}
                onClick={registrarOrcamento}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enviar orçamento pelo WhatsApp
              </a>

              <button
                type="button"
                className="carrinho-limpar"
                onClick={limparCarrinho}
              >
                Limpar orçamento
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

export default ModalOrcamento;
