import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Layers,
  Star,
  Settings,
  LogOut,
  ExternalLink,
} from "lucide-react";

import Login from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import Produtos from "./Produtos.jsx";
import Categorias from "./Categorias.jsx";
import Destaques from "./Destaques.jsx";
import Configuracoes from "./Configuracoes.jsx";
import "./Painel.css";

const menus = [
  { nome: "Visão geral", icone: LayoutDashboard },
  { nome: "Produtos", icone: Package },
  { nome: "Categorias", icone: Layers },
  { nome: "Destaques", icone: Star },
  { nome: "Configurações", icone: Settings },
];

function Painel() {
  const [autenticado, setAutenticado] = useState(
    () => sessionStorage.getItem("sessaoGravaPrime") === "true",
  );

  const [pagina, setPagina] = useState("Visão geral");

  useEffect(() => {
    document.title = autenticado
      ? "GravaPrime | Painel Administrativo"
      : "GravaPrime | Acesso Administrativo";
  }, [autenticado]);

  function entrar() {
    sessionStorage.setItem("sessaoGravaPrime", "true");
    setAutenticado(true);
  }

  function sair() {
    sessionStorage.removeItem("sessaoGravaPrime");
    setAutenticado(false);
    setPagina("Visão geral");
  }

  if (!autenticado) {
    return <Login entrar={entrar} />;
  }

  return (
    <div className="painel">
      <aside className="painel-lateral">
        <img
          className="painel-logo"
          src={`${import.meta.env.BASE_URL}logo.webp`}
          alt="GravaPrime"
        />

        <nav className="painel-menu" aria-label="Menu administrativo">
          {menus.map((menu) => (
            <button
              type="button"
              key={menu.nome}
              className={
                pagina === menu.nome ? "painel-item ativo" : "painel-item"
              }
              onClick={() => setPagina(menu.nome)}
            >
              <menu.icone />
              <span>{menu.nome}</span>
            </button>
          ))}
        </nav>

        <div className="painel-acoes">
          <Link to="/" className="painel-site">
            <ExternalLink />
            Visualizar site
          </Link>

          <button type="button" className="painel-sair" onClick={sair}>
            <LogOut />
            Sair
          </button>
        </div>
      </aside>

      <main className="painel-principal">
        <header className="painel-cabecalho">
          <h1>{pagina}</h1>

          <span className="painel-usuario">GravaPrime</span>
        </header>

        <div className="painel-conteudo">
          {pagina === "Visão geral" && <Dashboard />}
          {pagina === "Produtos" && <Produtos />}
          {pagina === "Categorias" && <Categorias />}
          {pagina === "Destaques" && <Destaques />}
          {pagina === "Configurações" && <Configuracoes />}
        </div>

        <footer className="painel-rodape">
          Desenvolvido por Corex Tecnologia
        </footer>
      </main>
    </div>
  );
}

export default Painel;
