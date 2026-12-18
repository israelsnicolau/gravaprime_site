import { MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { useLoja, linkWpp, linkEmail, registrarContato } from "../data/loja";
import "./Contato.css";

function Contato() {
  const { configuracoes } = useLoja();
  const contatos = [
  {
    id: 1,
    titulo: "WhatsApp",
    descricao: "Converse com nossa equipe",
    icone: MessageCircle,
    link: linkWpp(configuracoes, "Olá! Vim pelo site da GravaPrime."),
  },
  {
    id: 2,
    titulo: "Instagram",
    descricao: "Conheça nossos trabalhos",
    icone: FaInstagram,
    link: configuracoes.instagram || undefined,
  },
  {
    id: 3,
    titulo: "E-mail",
    descricao: "Envie sua mensagem",
    icone: Mail,
    link: linkEmail(configuracoes),
  },
];

  return (
    <section className="contato" id="contato">
      <div className="contato-chamada">
        <h2>E se criarmos algo juntos?</h2>
        <p>
          Estamos prontos para transformar suas ideias em possibilidades. Vamos
          conversar?
        </p>
      </div>

      <div className="contato-cards">
        {contatos.map((contato) => (
          <a
            className="contato-card"
            key={contato.id}
            href={contato.link}
            aria-disabled={!contato.link}
            onClick={contato.link ? registrarContato : undefined}
            target="_blank"
            rel="noopener noreferrer"
          >
            <contato.icone />

            <div className="contato-informacoes">
              <h3>{contato.titulo}</h3>
              <p>{contato.descricao}</p>
            </div>

            <ArrowUpRight className="contato-seta" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contato;
