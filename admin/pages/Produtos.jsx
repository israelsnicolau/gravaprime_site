import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import ModalAdmin from "../components/ModalAdmin.jsx";
import { useLoja, salvarProduto, excluirProduto, urlImagem } from "../../src/data/loja";

const vazio = { nome: "", categoria: "", descricao: "", imagem: "" };
export default function Produtos() {
  const { produtos, categorias } = useLoja();
  const [modal, setModal] = useState(null);
  const [dados, setDados] = useState(vazio);
  const [erroImagem, setErroImagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  function abrir(produto = null) {
    setDados(produto ? { ...produto } : { ...vazio, categoria: categorias[0] || "" });
    setErroImagem("");
    setModal({ tipo: "editar", produto });
  }
  function campo(e) { setDados(s => ({ ...s, [e.target.name]: e.target.value })); }
  function imagem(e) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    setErroImagem("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(arquivo.type) || arquivo.size > 1024 * 1024) {
      setErroImagem("Use uma imagem JPG, PNG ou WebP de até 1 MB.");
      return;
    }
    const leitor = new FileReader();
    setCarregando(true);
    leitor.onload = () => { setDados(s => ({ ...s, imagem: leitor.result })); setCarregando(false); };
    leitor.onerror = () => { setErroImagem("Não foi possível ler a imagem."); setCarregando(false); };
    leitor.readAsDataURL(arquivo);
  }
  return <>
    <div className="admin-barra"><p>{produtos.length} produtos cadastrados</p><button className="admin-primario" onClick={() => abrir()}><Plus /> Novo produto</button></div>
    <div className="painel-produtos">
      {produtos.map(p => <article className="painel-produto" key={p.id}>
        <img src={urlImagem(p.imagem)} alt={p.nome} /><h3>{p.nome}</h3><p>{p.categoria}</p>
        <p>{p.descricao}</p><span>{p.destaque ? "Em destaque" : "Catálogo"}</span>
        <div className="admin-acoes"><button onClick={() => abrir(p)}><Pencil /> Editar</button><button className="admin-perigo" onClick={() => setModal({ tipo: "excluir", produto: p })}><Trash2 /> Excluir</button></div>
      </article>)}
    </div>
    {modal?.tipo === "editar" && <ModalAdmin titulo={modal.produto ? "Editar produto" : "Novo produto"} fechar={() => setModal(null)} salvar={() => {
      if (carregando || erroImagem) throw new Error(erroImagem || "Aguarde a leitura da imagem.");
      salvarProduto(dados, modal.produto?.id ?? null);
    }}>
      <label>Nome<input name="nome" value={dados.nome} onChange={campo} required /></label>
      <label>Categoria<select name="categoria" value={dados.categoria} onChange={campo} required><option value="">Selecione</option>{categorias.map(c => <option key={c}>{c}</option>)}</select></label>
      {!categorias.length && <p>Cadastre uma categoria antes do produto.</p>}
      <label>Descrição<textarea name="descricao" value={dados.descricao} onChange={campo} rows={3} /></label>
      <label>Imagem<input type="file" accept="image/jpeg,image/png,image/webp" onChange={imagem} /></label>
      {erroImagem && <p className="admin-erro">{erroImagem}</p>}
      {dados.imagem && <img className="admin-preview" src={urlImagem(dados.imagem)} alt="Prévia" />}
    </ModalAdmin>}
    {modal?.tipo === "excluir" && <ModalAdmin titulo="Excluir produto" acao="Excluir" perigo fechar={() => setModal(null)} salvar={() => excluirProduto(modal.produto.id)}>
      <p>Deseja excluir <strong>{modal.produto.nome}</strong> do catálogo e dos destaques?</p>
    </ModalAdmin>}
  </>;
}
