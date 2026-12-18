import { createContext, useContext, useEffect, useState } from "react";
import { useLoja } from "../data/loja";

const CarrinhoContext = createContext(null);

export function CarrinhoProvider({ children }) {
  const { produtos } = useLoja();
  const [ids, setIds] = useState(() => {
    try {
      const salvos = JSON.parse(
        localStorage.getItem("carrinhoGravaPrime") || "[]",
      );

      return Array.isArray(salvos) ? salvos : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrinhoGravaPrime", JSON.stringify(ids));
  }, [ids]);

  const carrinho = produtos.filter((produto) => ids.includes(produto.id));

  function adicionarProduto(produto) {
    setIds((anteriores) => {
      if (anteriores.includes(produto.id)) {
        return anteriores;
      }

      return [...anteriores, produto.id];
    });
  }

  function removerProduto(id) {
    setIds((anteriores) => anteriores.filter((item) => item !== id));
  }

  function limparCarrinho() {
    setIds([]);
  }

  function produtoSelecionado(id) {
    return ids.includes(id);
  }

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        adicionarProduto,
        removerProduto,
        limparCarrinho,
        produtoSelecionado,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  const contexto = useContext(CarrinhoContext);

  if (!contexto) {
    throw new Error("CarrinhoProvider não encontrado.");
  }

  return contexto;
}
