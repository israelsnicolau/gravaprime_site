import { Package, Layers, Star, Eye, Users, ShoppingCart, MessageCircle } from "lucide-react";
import { useLoja } from "../../src/data/loja";
import { obterProdutosDestaque } from "../../src/data/produtos";
export default function Dashboard() {
  const { produtos, categorias, relatorios } = useLoja();
  const r = relatorios;
  const ranking = produtos.map(p => ({ ...p, total: r.selecoes[p.id] || 0 })).sort((a,b) => b.total - a.total);
  const cards = [
    ["Produtos", produtos.length, Package], ["Categorias", categorias.length, Layers], ["Destaques", obterProdutosDestaque(produtos).length, Star],
    ["Sessões locais", r.visitas, Users], ["Acessos à página", r.visualizacoes, Eye],
    ["Seleções no carrinho", Object.values(r.selecoes).reduce((a,b) => a+b, 0), ShoppingCart],
    ["Cliques para orçar", r.orcamentos, MessageCircle], ["Cliques de contato", r.contatos, MessageCircle],
  ];
  const dias = Object.entries(r.dias).sort(([a],[b]) => b.localeCompare(a)).slice(0,7);
  return <>
    <h2>Visão geral</h2>
    <p className="admin-aviso">Estatísticas locais deste navegador. Não representam todos os visitantes do site.</p>
    <div className="painel-resumo">{cards.map(([nome,total,Icone]) => <article className="painel-card" key={nome}><Icone /><h3>{nome}</h3><strong>{total}</strong></article>)}</div>
    <section className="admin-relatorio"><h2>Produtos mais selecionados</h2>
      {!ranking.some(p => p.total) && <p>Ainda não há seleções registradas.</p>}
      {ranking.filter(p => p.total > 0).map(p => <div className="admin-relatorio-linha" key={p.id}><span>{p.nome}</span><strong>{p.total}</strong></div>)}
    </section>
    <section className="admin-relatorio"><h2>Atividade recente</h2>
      {dias.length ? <div className="admin-tabela"><table><thead><tr><th>Data</th><th>Sessões</th><th>Acessos</th><th>Seleções</th><th>Cliques para orçar</th><th>Contatos</th></tr></thead><tbody>{dias.map(([dia,v]) => <tr key={dia}><td>{dia.split("-").reverse().join("/")}</td><td>{v.visitas}</td><td>{v.visualizacoes}</td><td>{v.selecoes}</td><td>{v.orcamentos}</td><td>{v.contatos}</td></tr>)}</tbody></table></div> : <p>Ainda não há atividade registrada.</p>}
      <p className="admin-aviso">Cliques de orçamento não confirmam o envio de mensagens no WhatsApp.</p>
    </section>
  </>;
}
