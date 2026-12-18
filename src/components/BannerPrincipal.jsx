import { obterProdutosDestaque } from "../data/produtos";
import { useLoja, urlImagem, linkWpp, registrarContato } from "../data/loja";
import "./BannerPrincipal.css";

function BannerPrincipal() {
  const { produtos, configuracoes } = useLoja();
  const destaques = obterProdutosDestaque(produtos);

  return (
    <section className="banner" id="inicio">
      <div className="chamada">
        <h1>E se a gente fizer diferente?</h1>

        <p>
          Criamos possibilidades. Personalizamos experiências. Transformamos
          ideias em realidade.
        </p>
      </div>

      {destaques.length > 0 && (
        <div className="produtos">
          {destaques.map((produto) => (
            <img
              key={produto.id}
              src={urlImagem(produto.imagem)}
              alt={produto.nome}
            />
          ))}
        </div>
      )}

      <div className="btn-banner">
        <a
          className="btn-banner-orcamento"
          href={linkWpp(configuracoes, "Olá! Vim pelo site da GravaPrime e gostaria de solicitar um orçamento.")}
          onClick={registrarContato}
          target="_blank"
          rel="noopener noreferrer"
        >
          Vamos criar juntos
        </a>
      </div>
    </section>
  );
}

export default BannerPrincipal;
