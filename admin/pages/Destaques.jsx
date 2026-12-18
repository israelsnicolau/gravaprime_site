import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import ModalAdmin from "../components/ModalAdmin.jsx";
import { useLoja, salvarDestaques, urlImagem } from "../../src/data/loja";
import { obterProdutosDestaque } from "../../src/data/produtos";
export default function Destaques() {
  const { produtos } = useLoja();
  const destaques = obterProdutosDestaque(produtos);
  const [modal, setModal] = useState(null);
  const [ids, setIds] = useState([]);
  function abrir() { setIds(Array.from({ length: 3 }, (_, i) => destaques[i] ? String(destaques[i].id) : "")); setModal({ tipo: "editar" }); }
  return <>
    <div className="admin-barra"><p>{destaques.length} de 3 posições utilizadas</p><button className="admin-primario" onClick={abrir}><Pencil /> Alterar destaques</button></div>
    <div className="painel-produtos">{destaques.map((p, i) => <article className="painel-produto" key={p.id}>
      <img src={urlImagem(p.imagem)} alt={p.nome} /><h3>{p.nome}</h3><p>Posição {i + 1}</p>
      <button className="admin-perigo" onClick={() => setModal({ tipo: "excluir", produto: p })}><Trash2 /> Remover destaque</button>
    </article>)}</div>
    {modal?.tipo === "editar" && <ModalAdmin titulo="Selecionar destaques" fechar={() => setModal(null)} salvar={() => salvarDestaques(ids.filter(Boolean).map(id => produtos.find(p => String(p.id) === id)?.id))}>
      {[0,1,2].map(i => <label key={i}>Posição {i+1}<select value={ids[i]} onChange={e => setIds(s => s.map((id,j) => i === j ? e.target.value : id))}><option value="">Nenhum</option>{produtos.map(p => <option key={p.id} value={String(p.id)} disabled={ids.some((id,j) => j !== i && id === String(p.id))}>{p.nome}</option>)}</select></label>)}
    </ModalAdmin>}
    {modal?.tipo === "excluir" && <ModalAdmin titulo="Remover destaque" acao="Remover" perigo fechar={() => setModal(null)} salvar={() => salvarDestaques(destaques.filter(p => p.id !== modal.produto.id).map(p => p.id))}><p>Remover {modal.produto.nome} do banner? O produto permanecerá no catálogo.</p></ModalAdmin>}
  </>;
}
