import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCarrinho } from "../context/CarrinhoContext";
import ModalOrcamento from "./ModalOrcamento";
import "./CarrinhoFlutuante.css";

function CarrinhoFlutuante() {
  const [aberto, setAberto] = useState(false);

  const { carrinho } = useCarrinho();

  return (
    <>
      <button
        id="botao-carrinho"
        className={
          carrinho.length > 0
            ? "carrinho-flutuante"
            : "carrinho-flutuante oculto"
        }
        type="button"
        aria-label={`Abrir orçamento com ${carrinho.length} produtos`}
        aria-haspopup="dialog"
        onClick={() => setAberto(true)}
      >
        <ShoppingCart className="carrinho-icone" aria-hidden="true" />

        <span className="carrinho-contador">{carrinho.length}</span>
      </button>

      <ModalOrcamento aberto={aberto} fechar={() => setAberto(false)} />
    </>
  );
}

export default CarrinhoFlutuante;
