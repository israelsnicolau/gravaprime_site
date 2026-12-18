import "./Solucoes.css";

const solucoes = [
  {
    id: 1,
    titulo: "Criar",
    descricao:
      "Da ideia ao objeto: desenvolvemos soluções que ganham forma e função.",
    imagem: "criar.webp",
  },
  {
    id: 2,
    titulo: "Gravar",
    descricao:
      "Precisão que marca. Gravamos com tecnologia e cuidado para entregar detalhes que ficam.",
    imagem: "gravar.webp",
  },

  {
    id: 3,
    titulo: "Colorir",
    descricao:
      "Imprimimos cores que comunicam, valorizam e transformam superfícies em experiências.",
    imagem: "colorir.webp",
  },

  {
    id: 4,
    titulo: "Personalizar",
    descricao:
      "Tornamos cada peça única. Do acabamento ao detalhe final, personalizamos do seu jeito para refletir identidades e criar conexões reais.",
    imagem: "personalizar.webp",
  },
];
function Solucoes() {
  return (
    <section className="solucoes" id="solucoes">
      <h2>O que a gente consegue fazer?</h2>
      <div className="solucoes-card">
        {solucoes.map((solucao) => (
          <article className="solucao" key={solucao.id}>
            <div className="conteudo">
              <h3>{solucao.titulo}</h3>
              <p>{solucao.descricao}</p>
            </div>
            <img
              alt={solucao.titulo}
              src={`${import.meta.env.BASE_URL}solucoes/${solucao.imagem}`}
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export default Solucoes;
