import { useState } from "react";
import { Layers, Plus, Pencil, Trash2 } from "lucide-react";
import ModalAdmin from "../components/ModalAdmin.jsx";
import { useLoja, salvarCategoria, excluirCategoria } from "../../src/data/loja";
export default function Categorias() {
  const { categorias, produtos } = useLoja();
  const [modal, setModal] = useState(null);
  const [nome, setNome] = useState("");
  function abrir(c = null) { setNome(c || ""); setModal({ tipo: "editar", categoria: c }); }
  return <>
    <div className="admin-barra"><p>{categorias.length} categorias</p><button className="admin-primario" onClick={() => abrir()}><Plus /> Nova categoria</button></div>
    <div className="painel-categorias">{categorias.map(c => <article className="painel-categoria admin-categoria" key={c}>
      <Layers /><div><h3>{c}</h3><p>{produtos.filter(p => p.categoria === c).length} produtos</p></div>
      <div className="admin-acoes"><button aria-label={"Editar " + c} onClick={() => abrir(c)}><Pencil /></button><button className="admin-perigo" aria-label={"Excluir " + c} onClick={() => setModal({ tipo: "excluir", categoria: c })}><Trash2 /></button></div>
    </article>)}</div>
    {modal?.tipo === "editar" && <ModalAdmin titulo={modal.categoria ? "Editar categoria" : "Nova categoria"} fechar={() => setModal(null)} salvar={() => salvarCategoria(nome, modal.categoria)}><label>Nome<input required value={nome} onChange={e => setNome(e.target.value)} /></label></ModalAdmin>}
    {modal?.tipo === "excluir" && <ModalAdmin titulo="Excluir categoria" acao="Excluir" perigo fechar={() => setModal(null)} salvar={() => excluirCategoria(modal.categoria)}><p>Deseja excluir <strong>{modal.categoria}</strong>? Categorias com produtos precisam ser esvaziadas antes.</p></ModalAdmin>}
  </>;
}
