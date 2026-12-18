import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import { useEffect, useRef } from "react";

import Header from "./components/Header.jsx";
import BannerPrincipal from "./components/BannerPrincipal.jsx";
import Solucoes from "./components/Solucoes.jsx";
import Catalogo from "./components/Catalogo.jsx";
import Contato from "./components/Contato.jsx";
import CarrinhoFlutuante from "./components/CarrinhoFlutuante.jsx";
import { CarrinhoProvider } from "./context/CarrinhoContext.jsx";
import Wpp from "./components/Wpp.jsx";
import Footer from "./components/Footer.jsx";
import Painel from "../admin/pages/Painel.jsx";
import { registrarVisita } from "./data/loja";

function Site() {
  const visitaRegistrada = useRef(false);

  useEffect(() => {
    document.title = "GravaPrime";
  }, []);

  useEffect(() => {
    if (!visitaRegistrada.current) {
      registrarVisita();
      visitaRegistrada.current = true;
    }
  }, []);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elementos = document.querySelectorAll(
      ".solucoes, .catalogo, .contato, .footer",
    );

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.remove("entrada-pendente");
            entrada.target.classList.add("entrada-visivel");
            observer.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: 0.05,
      },
    );

    elementos.forEach((elemento) => {
      elemento.classList.add("entrada-pendente");
      observer.observe(elemento);
    });

    return () => {
      observer.disconnect();

      elementos.forEach((elemento) => {
        elemento.classList.remove("entrada-pendente", "entrada-visivel");
      });
    };
  }, []);

  return (
    <>
      <CarrinhoProvider>
        <div className="footer-folhas site-folhas" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <Header />
        <BannerPrincipal />
        <Solucoes />
        <Catalogo />
        <Contato />
        <CarrinhoFlutuante />
        <Wpp />
      </CarrinhoProvider>

      <Footer />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Site />} />

        <Route path="/914587075014352589485068" element={<Painel />} />

        <Route path="*" element={<Site />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
