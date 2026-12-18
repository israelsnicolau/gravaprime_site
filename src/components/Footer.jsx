import { Mail, Shield } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useLoja, linkWpp, linkEmail, registrarContato } from "../data/loja";
import "./Footer.css";

const navegacao = [
  { nome: "Início", id: "inicio" },
  { nome: "Soluções", id: "solucoes" },
  { nome: "Catálogo", id: "catalogo" },
  { nome: "Contato", id: "contato" },
];

function Footer() {
  const { configuracoes } = useLoja();
  const contatos = [
  {
    nome: "Instagram",
    descricao: "Instagram",
    icone: FaInstagram,
    link: configuracoes.instagram || undefined,
  },
  {
    nome: "WhatsApp",
    descricao: "+" + configuracoes.whatsapp,
    icone: FaWhatsapp,
    link: linkWpp(configuracoes, "Olá! Vim pelo site da GravaPrime."),
  },
  {
    nome: "E-mail",
    descricao: configuracoes.email || "E-mail",
    icone: Mail,
    link: linkEmail(configuracoes),
  },
];


  const dominio = window.location.hostname;

  const linkSeguranca = `https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(dominio)}`;

  function navegar(evento, id) {
    evento.preventDefault();

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <footer className="footer">
      <div className="footer-folhas" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="footer-container">
        <div className="footer-conteudo">
          <div className="footer-coluna footer-marca">
            <img
              className="footer-logo"
              src={`${import.meta.env.BASE_URL}logo.webp`}
              alt="GravaPrime"
            />

            <div className="footer-redes">
              <span>Siga a GravaPrime</span>

              <div className="footer-redes-icones">
                {contatos.map((contato) => (
                  <a
                    key={contato.nome}
                    href={contato.link || undefined}
                    onClick={contato.link ? registrarContato : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={contato.nome}
                    aria-disabled={!contato.link}
                  >
                    <contato.icone />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className="footer-coluna" aria-label="Navegação do rodapé">
            <h3>Institucional</h3>

            {navegacao.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(evento) => navegar(evento, item.id)}
              >
                {item.nome}
              </a>
            ))}
          </nav>

          <div className="footer-coluna">
            <h3>Contato</h3>

            {contatos.map((contato) => (
              <a
                className="footer-info"
                key={contato.nome}
                href={contato.link || undefined}
                    onClick={contato.link ? registrarContato : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!contato.link}
              >
                <contato.icone />

                <span>{contato.descricao}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-seguranca">
          <a
            className="footer-seguranca-link"
            href={linkSeguranca}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Shield />

            <span>
              <strong>Segurança do site</strong>

              <small>Consultar no Google Safe Browsing</small>
            </span>
          </a>
        </div>

        <div className="footer-empresa">
          <p>
            <strong>{configuracoes.nomeEmpresa}</strong>
          </p>

          <p>CNPJ: {configuracoes.cnpj || "a definir"}</p>

          <p>Endereço: {configuracoes.endereco || "a definir"}</p>
        </div>

        <div className="footer-inferior">
          <p className="footer-creditos">
            © {new Date().getFullYear()} GravaPrime. Todos os direitos
            reservados. Desenvolvido por{" "}
            <a
              href="https://corexbr.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              Corex Tecnologia
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
