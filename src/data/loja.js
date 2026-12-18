import { useSyncExternalStore } from "react";
import { produtos as iniciais } from "./produtos.js";

const CHAVE = "gravaprime.loja.demo.v1";
const inicial = {
  produtos: iniciais,
  categorias: [...new Set(iniciais.map(p => p.categoria))],
  configuracoes: { nomeEmpresa: "GravaPrime", whatsapp: "5511911014699", instagram: "", email: "", cnpj: "", endereco: "" },
  relatorios: { visitas: 0, visualizacoes: 0, selecoes: {}, orcamentos: 0, contatos: 0, dias: {} },
};

function ler() {
  try {
    const valor = JSON.parse(localStorage.getItem(CHAVE));
    if (valor && Array.isArray(valor.produtos) && Array.isArray(valor.categorias)) {
      return { ...inicial, ...valor, configuracoes: { ...inicial.configuracoes, ...valor.configuracoes }, relatorios: { ...inicial.relatorios, ...valor.relatorios } };
    }
  } catch { /* usa dados iniciais */ }
  return inicial;
}

let estado = ler();
const ouvintes = new Set();
function avisar() { ouvintes.forEach(fn => fn()); }
function subscribe(fn) { ouvintes.add(fn); return () => ouvintes.delete(fn); }
function snapshot() { return estado; }
window.addEventListener("storage", e => {
  if (e.key === CHAVE || e.key === null) { estado = ler(); avisar(); }
});
export function useLoja() { return useSyncExternalStore(subscribe, snapshot); }

function atualizar(fn) {
  const proximo = fn(ler());
  try { localStorage.setItem(CHAVE, JSON.stringify(proximo)); }
  catch { throw new Error("Não foi possível salvar. Verifique o espaço disponível no navegador."); }
  estado = proximo;
  avisar();
}

const normal = s => s.trim().toLocaleLowerCase("pt-BR");
export function salvarProduto(dados, id = null) {
  const nome = dados.nome.trim();
  const categoria = dados.categoria.trim();
  const descricao = dados.descricao.trim();
  if (!nome || !categoria || !dados.imagem) throw new Error("Preencha nome, categoria e imagem.");
  atualizar(s => {
    if (!s.categorias.includes(categoria)) throw new Error("Categoria inválida.");
    const campos = { nome, categoria, descricao, imagem: dados.imagem };
    if (id !== null) {
      if (!s.produtos.some(p => p.id === id)) throw new Error("Produto não encontrado.");
      return { ...s, produtos: s.produtos.map(p => p.id === id ? { ...p, ...campos } : p) };
    }
    return { ...s, produtos: [...s.produtos, { id: crypto.randomUUID(), ...campos, destaque: false, ordemDestaque: null }] };
  });
}
export function excluirProduto(id) {
  atualizar(s => ({ ...s, produtos: s.produtos.filter(p => p.id !== id) }));
}
export function salvarCategoria(nome, anterior = null) {
  nome = nome.trim();
  if (!nome || normal(nome) === "todos") throw new Error("Informe um nome válido.");
  atualizar(s => {
    if (s.categorias.some(c => normal(c) === normal(nome) && c !== anterior)) throw new Error("Essa categoria já existe.");
    if (anterior !== null && !s.categorias.includes(anterior)) throw new Error("Categoria não encontrada.");
    return {
      ...s,
      categorias: anterior === null ? [...s.categorias, nome] : s.categorias.map(c => c === anterior ? nome : c),
      produtos: s.produtos.map(p => p.categoria === anterior ? { ...p, categoria: nome } : p),
    };
  });
}
export function excluirCategoria(nome) {
  atualizar(s => {
    if (s.produtos.some(p => p.categoria === nome)) throw new Error("Mova ou exclua os produtos desta categoria antes de removê-la.");
    return { ...s, categorias: s.categorias.filter(c => c !== nome) };
  });
}
export function salvarDestaques(ids) {
  if (ids.length > 3 || new Set(ids).size !== ids.length) throw new Error("Escolha até três produtos diferentes.");
  atualizar(s => {
    if (ids.some(id => !s.produtos.some(p => p.id === id))) throw new Error("Produto não encontrado.");
    return { ...s, produtos: s.produtos.map(p => {
      const posicao = ids.indexOf(p.id);
      return { ...p, destaque: posicao !== -1, ordemDestaque: posicao === -1 ? null : posicao + 1 };
    }) };
  });
}
export function salvarConfiguracoes(dados) {
  const whatsapp = dados.whatsapp.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(whatsapp)) throw new Error("Informe o WhatsApp com código do país e DDD.");
  if (!dados.nomeEmpresa.trim()) throw new Error("Informe a razão social ou nome da empresa.");
  let instagram = dados.instagram.trim();
  if (instagram) {
    let url;
    try { url = new URL(instagram); } catch { throw new Error("Informe a URL completa do Instagram."); }
    if (url.protocol !== "https:" || !["instagram.com", "www.instagram.com"].includes(url.hostname)) throw new Error("Informe um link HTTPS do Instagram.");
    instagram = url.href;
  }
  atualizar(s => ({ ...s, configuracoes: { ...dados, whatsapp, instagram, email: dados.email.trim(), nomeEmpresa: dados.nomeEmpresa.trim() } }));
}
export function urlImagem(imagem) {
  if (/^data:image\/(png|jpeg|webp);base64,/i.test(imagem)) return imagem;
  return import.meta.env.BASE_URL + imagem;
}
export function linkWpp(config, mensagem) {
  return "https://wa.me/" + config.whatsapp + "?text=" + encodeURIComponent(mensagem);
}
export function linkEmail(config) { return config.email ? "mailto:" + config.email : undefined; }

function registrar(tipo, id) {
  try {
    atualizar(s => {
      const r = s.relatorios;
      const data = new Date().toLocaleDateString("sv-SE");
      const dias = { ...r.dias };
      const dia = { visitas: 0, visualizacoes: 0, selecoes: 0, orcamentos: 0, contatos: 0, ...dias[data] };
      if (tipo === "selecao") {
        dia.selecoes++;
        dias[data] = dia;
        return { ...s, relatorios: { ...r, dias, selecoes: { ...r.selecoes, [id]: (r.selecoes[id] || 0) + 1 } } };
      }
      dia[tipo]++;
      dias[data] = dia;
      return { ...s, relatorios: { ...r, dias, [tipo]: r[tipo] + 1 } };
    });
  } catch { /* métricas não impedem o uso do site */ }
}
export function registrarVisita() {
  try {
    if (!sessionStorage.getItem("gravaprime.visita")) {
      sessionStorage.setItem("gravaprime.visita", "1");
      registrar("visitas");
    }
  } catch { /* armazenamento indisponível */ }
  registrar("visualizacoes");
}
export const registrarSelecao = id => registrar("selecao", id);
export const registrarOrcamento = () => registrar("orcamentos");
export const registrarContato = () => registrar("contatos");
