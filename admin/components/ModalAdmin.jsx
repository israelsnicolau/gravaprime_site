import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import "./ModalAdmin.css";

export default function ModalAdmin({ titulo, fechar, salvar, acao = "Salvar", perigo = false, children }) {
  const ref = useRef(null);
  const id = useId();
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    const modal = ref.current;
    if (!modal.open) modal.showModal();
    return () => { if (modal.open) modal.close(); };
  }, []);

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    setOcupado(true);
    try { await salvar(); fechar(); }
    catch (err) { setErro(err.message || "Não foi possível salvar."); }
    finally { setOcupado(false); }
  }

  return (
    <dialog ref={ref} className="admin-modal" aria-labelledby={id}
      onCancel={e => { e.preventDefault(); if (!ocupado) fechar(); }}
      onClick={e => { if (e.target === e.currentTarget && !ocupado) fechar(); }}>
      <form className="admin-modal-form" onSubmit={enviar}>
        <header className="admin-modal-header">
          <h2 id={id}>{titulo}</h2>
          <button type="button" aria-label="Fechar" onClick={fechar} disabled={ocupado}><X /></button>
        </header>
        <div className="admin-modal-campos">{children}</div>
        {erro && <p className="admin-erro" role="alert">{erro}</p>}
        <div className="admin-modal-acoes">
          <button type="button" onClick={fechar} disabled={ocupado}>Cancelar</button>
          <button type="submit" className={perigo ? "admin-perigo" : "admin-primario"} disabled={ocupado}>{ocupado ? "Aguarde..." : acao}</button>
        </div>
      </form>
    </dialog>
  );
}
