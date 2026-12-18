import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  House,
  LayoutGrid,
  Sparkles,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import "./Header.css";

const navegacao = [
  { nome: "Início", id: "inicio", icone: House },
  { nome: "Catálogo", id: "catalogo", icone: LayoutGrid },
  { nome: "Sobre", id: "solucoes", icone: Sparkles },
  { nome: "Contato", id: "contato", icone: MessageCircle },
];

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const menuRef = useRef(null);
  const botaoRef = useRef(null);

  useEffect(() => {
    if (!menuAberto) return;

    function fecharFora(evento) {
      if (
        !menuRef.current?.contains(evento.target) &&
        !botaoRef.current?.contains(evento.target)
      ) {
        setMenuAberto(false);
      }
    }

    function fecharEscape(evento) {
      if (evento.key === "Escape") {
        setMenuAberto(false);
        botaoRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", fecharFora);
    document.addEventListener("keydown", fecharEscape);

    return () => {
      document.removeEventListener("pointerdown", fecharFora);
      document.removeEventListener("keydown", fecharEscape);
    };
  }, [menuAberto]);

  function navegar(evento, id) {
    evento.preventDefault();

    setMenuAberto(false);

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";

    if (id === "inicio") {
      window.scrollTo({
        top: 0,
        behavior,
      });

      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior,
      block: "start",
    });
  }

  return (
    <header className="cabecalho">
      <div className="footer-folhas header-folhas" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <a
        href="#inicio"
        className="logo"
        onClick={(evento) => navegar(evento, "inicio")}
      >
        <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="GravaPrime" />
      </a>

      <button
        ref={botaoRef}
        type="button"
        className={`menu-botao ${menuAberto ? "aberto" : ""}`}
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuAberto}
        aria-controls="menu-navegacao"
        onClick={() => setMenuAberto(!menuAberto)}
      >
        <Menu className="menu-abrir" aria-hidden="true" />
        <X className="menu-fechar" aria-hidden="true" />
      </button>

      <nav
        ref={menuRef}
        id="menu-navegacao"
        aria-label="Navegação principal"
        className={`navbar ${menuAberto ? "navbar-aberta" : ""}`}
      >
        <ul className="lista">
          {navegacao.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(evento) => navegar(evento, item.id)}
              >
                <item.icone className="menu-icone" aria-hidden="true" />

                <span>{item.nome}</span>

                <ArrowUpRight className="menu-seta" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
