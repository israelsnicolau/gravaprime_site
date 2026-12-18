import { useState } from "react";
import { Pencil } from "lucide-react";
import ModalAdmin from "../components/ModalAdmin.jsx";
import { useLoja, salvarConfiguracoes } from "../../src/data/loja";
const campos = [
  ["nomeEmpresa", "Nome / razão social", "text"],
  ["whatsapp", "WhatsApp (país + DDD + número)", "tel"],
  ["instagram", "Instagram (URL completa)", "url"],
  ["email", "E-mail", "email"],
  ["cnpj", "CNPJ", "text"],
  ["endereco", "Endereço", "text"],
];
export default function Configuracoes() {
  const { configuracoes } = useLoja();
  const [aberto, setAberto] = useState(false);
  const [dados, setDados] = useState(configuracoes);
  return <>
    <div className="admin-barra"><p>Informações exibidas no site</p><button className="admin-primario" onClick={() => { setDados({ ...configuracoes }); setAberto(true); }}><Pencil /> Editar informações</button></div>
    <div className="painel-configuracoes">{campos.map(([chave,nome]) => <p key={chave}><strong>{nome}: </strong>{configuracoes[chave] || "A definir"}</p>)}</div>
    {aberto && <ModalAdmin titulo="Editar informações da empresa" fechar={() => setAberto(false)} salvar={() => salvarConfiguracoes(dados)}>
      {campos.map(([chave,nome,tipo]) => <label key={chave}>{nome}<input type={tipo} value={dados[chave]} required={["nomeEmpresa","whatsapp"].includes(chave)} onChange={e => setDados(s => ({ ...s, [chave]: e.target.value }))} /></label>)}
    </ModalAdmin>}
  </>;
}
