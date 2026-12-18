import { FaWhatsapp } from "react-icons/fa";
import { useLoja, linkWpp, registrarContato } from "../data/loja";
import "./Wpp.css";

function Wpp() {
  const { configuracoes } = useLoja();
  return (
    <a
      className="wpp-flutuante"
      href={linkWpp(configuracoes, "Olá! Vim pelo site da GravaPrime e gostaria de mais informações.")}
      onClick={registrarContato}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Entrar em contato pelo WhatsApp"
    >
      <FaWhatsapp className="wpp-icone" aria-hidden="true" />
    </a>
  );
}

export default Wpp;
