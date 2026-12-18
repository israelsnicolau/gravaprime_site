export const produtos = [
  {
    id: 1,
    nome: "Copo térmico",
    categoria: "Copos e garrafas",
    descricao: "Copo térmico personalizado.",
    imagem: "banner/destaque-1.webp",
    destaque: true,
    ordemDestaque: 1,
  },
  {
    id: 2,
    nome: "Caderno personalizado",
    categoria: "Papelaria",
    descricao: "Caderno personalizado com sua identidade.",
    imagem: "banner/destaque-2.webp",
    destaque: true,
    ordemDestaque: 2,
  },
  {
    id: 3,
    nome: "Caneca personalizada",
    categoria: "Canecas",
    descricao: "Caneca personalizada para sua marca.",
    imagem: "banner/destaque-3.webp",
    destaque: true,
    ordemDestaque: 3,
  },
];

export function obterProdutosDestaque(lista = produtos) {
  return lista
    .filter((produto) => produto.destaque === true)
    .sort(
      (a, b) => (a.ordemDestaque ?? Infinity) - (b.ordemDestaque ?? Infinity),
    )
    .slice(0, 3);
}
