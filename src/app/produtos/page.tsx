"use client";

import React, { useMemo, useState } from "react";
import { Navbar } from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";
import { NAV_LINKS } from "@/constants/nav-links";
import useSWR from "swr";

// ==========================================
// TIPOS / CONTRATOS DE DADOS
// ==========================================
interface Ingrediente {
  objectId?: string;
  id: number;
  nome: string;
  alergenos: string[];
  stockBaixo?: boolean;
}

type EnquadramentoImagem = "cover" | "contain";
type PosicaoImagem = "center" | "top" | "bottom";

interface Produto {
  objectId?: string;
  id: number;
  nome: string;
  categoria: string;
  descricao: string;
  preco: number;
  disponivel: boolean;
  imagemUrl: string;
  enquadramentoImagem?: EnquadramentoImagem;
  posicaoImagem?: PosicaoImagem;
  ingredientesIds: number[];
}

// ==========================================
// FOTOS NA PASTA PUBLIC/ (NOMES EXATOS)
// ==========================================
const FOTOS_PADRAO_POR_CATEGORIA: Record<string, string> = {
  Cafés: "/Cappuccino-caseiro.jpg",
  Bolos: "/bolo-de-amendoim-receita.jpg",
  Salgados: "/Empada-de-frango.jpg",
};

// ==========================================
// DADOS INICIAIS (FALLBACK / MOCK LOCAL)
// ==========================================
const INGREDIENTES_MOCK: Ingrediente[] = [
  { id: 1, nome: "Café Expresso Especial", alergenos: [] },
  { id: 2, nome: "Leite integral", alergenos: ["lactose"], stockBaixo: true },
  { id: 3, nome: "Amêndoas laminadas", alergenos: ["amêndoa", "frutos secos"], stockBaixo: true },
  { id: 4, nome: "Manteiga", alergenos: ["lactose"], stockBaixo: true },
  { id: 5, nome: "Chocolate 70%", alergenos: ["lactose"] },
  { id: 6, nome: "Farinha de Trigo", alergenos: ["glúten"] },
];

const PRODUTOS_INICIAIS: Produto[] = [
  {
    id: 1,
    nome: "Cappuccino Cremoso",
    categoria: "Cafés",
    descricao: "Expresso encorpado com leite vaporizado e toque de chocolate.",
    preco: 12.5,
    disponivel: true,
    imagemUrl: "/Cappuccino-caseiro.jpg",
    enquadramentoImagem: "cover",
    posicaoImagem: "center",
    ingredientesIds: [1, 2, 5],
  },
  {
    id: 2,
    nome: "Bolo de Amêndoas",
    categoria: "Bolos",
    descricao: "Massa fofa com farinha de trigo e lâminas de amêndoas tostadas.",
    preco: 16.0,
    disponivel: true,
    imagemUrl: "/bolo-de-amendoim-receita.jpg",
    enquadramentoImagem: "cover",
    posicaoImagem: "center",
    ingredientesIds: [3, 4, 6],
  },
  {
    id: 3,
    nome: "Empada de Frango",
    categoria: "Salgados",
    descricao: "Massa amanteigada assada com recheio cremoso e temperos da casa.",
    preco: 9.9,
    disponivel: false,
    imagemUrl: "/Empada-de-frango.jpg",
    enquadramentoImagem: "cover",
    posicaoImagem: "center",
    ingredientesIds: [4, 6],
  },
];

// ==========================================
// CAMADA DE SERVIÇO (BACK4APP)
// ==========================================
const BACK4APP_API_URL =
  process.env.NEXT_PUBLIC_BACK4APP_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://parseapi.back4app.com";

const BACK4APP_APP_ID =
  process.env.NEXT_PUBLIC_BACK4APP_APP_ID ||
  "0BYkm0NKoKfbNjELnHGal9QLPT4mnvSIz3ouYp2F";

const BACK4APP_REST_API_KEY =
  process.env.NEXT_PUBLIC_BACK4APP_REST_API_KEY ||
  "2TrKC1GdNEBxRrtA0jZCmxU5GYluFVHGTqEHnoAF";

function getBack4AppClassUrl(className: "Produtos" | "Ingredientes") {
  const base = BACK4APP_API_URL.replace(/\/+$/, "");
  if (base.endsWith("/classes")) {
    return `${base}/${className}`;
  }
  return `${base}/classes/${className}`;
}

function getBack4AppHeaders(includeJson = true): HeadersInit {
  const headers: Record<string, string> = {
    "X-Parse-Application-Id": BACK4APP_APP_ID,
    "X-Parse-REST-API-Key": BACK4APP_REST_API_KEY,
  };
  if (includeJson) {
    headers["Content-Type"] = "application/json";
  }
  return headers;
}

const fetcherProdutos = async (): Promise<Produto[]> => {
  const res = await fetch(getBack4AppClassUrl("Produtos"), {
    headers: getBack4AppHeaders(false),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Erro ao buscar produtos");
  const data = await res.json();
  const lista: Produto[] = Array.isArray(data) ? data : data.results || [];
  return lista.map((item, index) => ({
    ...item,
    id: Number(item.id) || index + 1,
    preco: Number(item.preco) || 0,
    disponivel: Boolean(item.disponivel),
    imagemUrl:
      item.imagemUrl ||
      FOTOS_PADRAO_POR_CATEGORIA[item.categoria] ||
      FOTOS_PADRAO_POR_CATEGORIA.Cafés,
    enquadramentoImagem: item.enquadramentoImagem || "cover",
    posicaoImagem: item.posicaoImagem || "center",
    ingredientesIds: Array.isArray(item.ingredientesIds)
      ? item.ingredientesIds.map(Number)
      : [],
  }));
};

const fetcherIngredientes = async (): Promise<Ingrediente[]> => {
  const res = await fetch(getBack4AppClassUrl("Ingredientes"), {
    headers: getBack4AppHeaders(false),
    cache: "no-store",
  });
  if (!res.ok) return INGREDIENTES_MOCK;
  const data = await res.json();
  const lista: Partial<Ingrediente>[] = Array.isArray(data) ? data : data.results || [];
  if (lista.length === 0) return INGREDIENTES_MOCK;
  return lista.map((item, index) => ({
    ...item,
    id: Number(item.id) || index + 1,
    nome: item.nome || "",
    alergenos: Array.isArray(item.alergenos) ? item.alergenos : [],
    stockBaixo: Boolean(item.stockBaixo),
  }));
};

const CATEGORIAS = ["Cafés", "Bolos", "Salgados"];

function obterClassesImagem(
  enquadramento: EnquadramentoImagem = "cover",
  posicao: PosicaoImagem = "center"
) {
  const fitClass = enquadramento === "contain" ? "object-contain bg-[#EFE7D6]" : "object-cover";
  const posClass =
    posicao === "top"
      ? "object-top"
      : posicao === "bottom"
      ? "object-bottom"
      : "object-center";
  return `${fitClass} ${posClass}`;
}

export default function ProdutosPage() {
  const {
    data: produtos = PRODUTOS_INICIAIS,
    mutate: mutateProdutos,
    isLoading,
  } = useSWR<Produto[]>("produtos", fetcherProdutos, {
    fallbackData: PRODUTOS_INICIAIS,
    revalidateOnFocus: false,
  });

  const { data: ingredientes = INGREDIENTES_MOCK } = useSWR<Ingrediente[]>(
    "ingredientes",
    fetcherIngredientes,
    {
      fallbackData: INGREDIENTES_MOCK,
      revalidateOnFocus: false,
    }
  );

  // Estados de visualização e filtros
  const [modoVisualizacao, setModoVisualizacao] = useState<"cards" | "tabela">("cards");
  const [apenasDisponiveis, setApenasDisponiveis] = useState(false);
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("Todas");
  const [busca, setBusca] = useState("");

  // Estados do formulário (Novo / Editar)
  const [modalFormAberto, setModalFormAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("Cafés");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const [enquadramentoImagem, setEnquadramentoImagem] =
    useState<EnquadramentoImagem>("cover");
  const [posicaoImagem, setPosicaoImagem] = useState<PosicaoImagem>("center");
  const [disponivel, setDisponivel] = useState(true);
  const [ingredientesSelecionados, setIngredientesSelecionados] = useState<number[]>([]);
  const [erroForm, setErroForm] = useState("");

  // Estado do modal de exclusão com confirmação
  const [produtoParaExcluir, setProdutoParaExcluir] = useState<Produto | null>(null);

  // ==========================================
  // MÉTRICAS E FILTRAGEM
  // ==========================================
  const totalProdutos = produtos.length;
  const totalDisponiveis = produtos.filter((p) => p.disponivel).length;

  const produtosFiltrados = useMemo(() => {
    return produtos.filter((produto) => {
      const bateStatus = apenasDisponiveis ? produto.disponivel : true;
      const bateCategoria =
        categoriaFiltro === "Todas" || produto.categoria === categoriaFiltro;
      const termo = busca.toLowerCase().trim();
      const bateBusca =
        !termo ||
        produto.nome.toLowerCase().includes(termo) ||
        produto.categoria.toLowerCase().includes(termo);
      return bateStatus && bateCategoria && bateBusca;
    });
  }, [produtos, apenasDisponiveis, categoriaFiltro, busca]);

  const obterDetalhesIngredientes = (ids: number[]) => {
    const lista = ingredientes.filter((ing) => ids.includes(ing.id));
    const alergenos = Array.from(new Set(lista.flatMap((ing) => ing.alergenos)));
    return { lista, alergenos };
  };

  // ==========================================
  // AÇÕES DE FORMULÁRIO (CRIAR / EDITAR)
  // ==========================================
  const abrirModalNovo = () => {
    setProdutoEditando(null);
    setNome("");
    setCategoria("Cafés");
    setDescricao("");
    setPreco("");
    setImagemUrl(FOTOS_PADRAO_POR_CATEGORIA["Cafés"]);
    setEnquadramentoImagem("cover");
    setPosicaoImagem("center");
    setDisponivel(true);
    setIngredientesSelecionados([]);
    setErroForm("");
    setModalFormAberto(true);
  };

  const abrirModalEditar = (produto: Produto) => {
    setProdutoEditando(produto);
    setNome(produto.nome);
    setCategoria(produto.categoria);
    setDescricao(produto.descricao);
    setPreco(String(produto.preco));
    setImagemUrl(
      produto.imagemUrl ||
        FOTOS_PADRAO_POR_CATEGORIA[produto.categoria] ||
        FOTOS_PADRAO_POR_CATEGORIA.Cafés
    );
    setEnquadramentoImagem(produto.enquadramentoImagem || "cover");
    setPosicaoImagem(produto.posicaoImagem || "center");
    setDisponivel(produto.disponivel);
    setIngredientesSelecionados(produto.ingredientesIds);
    setErroForm("");
    setModalFormAberto(true);
  };

  const alternarIngrediente = (id: number) => {
    setIngredientesSelecionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const salvarProduto = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroForm("");

    const precoNumerico = parseFloat(preco.replace(",", "."));
    if (!nome.trim()) {
      setErroForm("Informe o nome do produto.");
      return;
    }
    if (isNaN(precoNumerico) || precoNumerico <= 0) {
      setErroForm("Informe um preço válido maior que zero.");
      return;
    }
    if (ingredientesSelecionados.length === 0) {
      setErroForm("Selecione pelo menos um ingrediente para o produto.");
      return;
    }

    const imagemFinal =
      imagemUrl.trim() ||
      FOTOS_PADRAO_POR_CATEGORIA[categoria] ||
      FOTOS_PADRAO_POR_CATEGORIA.Cafés;

    const payloadProduto = {
      nome: nome.trim(),
      categoria,
      descricao: descricao.trim(),
      preco: precoNumerico,
      imagemUrl: imagemFinal,
      enquadramentoImagem,
      posicaoImagem,
      disponivel,
      ingredientesIds: ingredientesSelecionados,
    };

    try {
      if (produtoEditando) {
        const targetId = produtoEditando.objectId || produtoEditando.id;
        const res = await fetch(`${getBack4AppClassUrl("Produtos")}/${targetId}`, {
          method: "PUT",
          headers: getBack4AppHeaders(true),
          body: JSON.stringify(payloadProduto),
        });
        if (!res.ok) {
          throw new Error("Não foi possível atualizar o produto no Back4App.");
        }

        await mutateProdutos(fetcherProdutos, { revalidate: true });
      } else {
        const res = await fetch(getBack4AppClassUrl("Produtos"), {
          method: "POST",
          headers: getBack4AppHeaders(true),
          body: JSON.stringify(payloadProduto),
        });
        if (!res.ok) {
          throw new Error("Não foi possível cadastrar o produto no Back4App.");
        }

        await mutateProdutos(fetcherProdutos, { revalidate: true });
      }

      setModalFormAberto(false);
    } catch (err) {
      setErroForm(
        err instanceof Error ? err.message : "Erro ao salvar produto no Back4App."
      );
    }
  };

  // ==========================================
  // EXCLUSÃO COM CONFIRMAÇÃO
  // ==========================================
  const confirmarExclusao = async () => {
    if (!produtoParaExcluir) return;

    const targetId = produtoParaExcluir.objectId || produtoParaExcluir.id;
    const res = await fetch(`${getBack4AppClassUrl("Produtos")}/${targetId}`, {
      method: "DELETE",
      headers: getBack4AppHeaders(false),
    });

    if (res.ok) {
      await mutateProdutos(fetcherProdutos, { revalidate: true });
    } else {
      await mutateProdutos(
        produtos.filter((p) => p.id !== produtoParaExcluir.id),
        false
      );
    }

    setProdutoParaExcluir(null);
  };

  const formatarMoeda = (valor: number) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EC] text-[#1A1A1A] font-sans">
      <Navbar navLinks={NAV_LINKS} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {/* CABEÇALHO DA PÁGINA */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold text-[#1E2782] sm:text-5xl">
              Produtos
            </h1>
            <p className="mt-2.5 mb-2 max-w-2xl text-base text-[#5C584F] leading-relaxed">
              Cardápio da cafeteria, composição de ingredientes e alérgenos de cada item.
            </p>
          </div>

          <button
            onClick={abrirModalNovo}
            className="bg-[#1E2782] hover:bg-[#161E66] text-[#E5BC7B] text-sm font-semibold px-5 py-3 rounded-xl transition cursor-pointer self-start"
          >
            + Novo produto
          </button>
        </div>

        {/* CARDS DE RESUMO + CONTROLES */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex gap-4">
            <div className="bg-[#1E2782] rounded-xl px-6 py-4 min-w-[160px] shadow-sm">
              <span className="block text-xs uppercase tracking-wider font-bold text-[#E5BC7B] opacity-95">
                PRODUTOS
              </span>
              <span className="text-3xl font-bold text-white mt-1 block">{totalProdutos}</span>
            </div>

            <div className="bg-[#7A4222] text-white rounded-xl px-6 py-4 min-w-[160px] shadow-sm">
              <span className="block text-xs uppercase tracking-wider font-bold opacity-90">
                DISPONÍVEIS
              </span>
              <span className="text-3xl font-bold mt-1 block">{totalDisponiveis}</span>
            </div>
          </div>

          {/* FILTROS E ALTERNÂNCIA CARDS / TABELA */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="bg-white border border-[#B8AE99] rounded-lg px-4 py-2 text-sm text-[#3C3830] placeholder:text-[#7A7365] focus:outline-none focus:border-[#1E2782]"
            />

            <select
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
              aria-label="Filtrar por categoria"
              className="bg-white border border-[#B8AE99] rounded-lg px-4 py-2 text-sm text-[#3C3830] focus:outline-none focus:border-[#1E2782]"
            >
              <option value="Todas">Todas categorias</option>
              {CATEGORIAS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <button
              onClick={() => setApenasDisponiveis((prev) => !prev)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition cursor-pointer ${
                apenasDisponiveis
                  ? "bg-[#7A4222] text-white border-[#7A4222]"
                  : "bg-transparent text-[#5C584F] border-[#B8AE99] hover:border-[#7A4222]"
              }`}
            >
              Só disponíveis
            </button>

            <div className="inline-flex rounded-lg border border-[#B8AE99] overflow-hidden bg-white">
              <button
                onClick={() => setModoVisualizacao("cards")}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  modoVisualizacao === "cards"
                    ? "bg-[#1E2782] text-[#E5BC7B]"
                    : "text-[#5C584F] hover:bg-[#EFE7D6]"
                }`}
              >
                Cards
              </button>
              <button
                onClick={() => setModoVisualizacao("tabela")}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  modoVisualizacao === "tabela"
                    ? "bg-[#1E2782] text-[#E5BC7B]"
                    : "text-[#5C584F] hover:bg-[#EFE7D6]"
                }`}
              >
                Tabela
              </button>
            </div>
          </div>
        </div>

        {/* LISTAGEM DE PRODUTOS */}
        {isLoading ? (
          <p className="text-sm text-[#5C584F]">Carregando produtos...</p>
        ) : produtosFiltrados.length === 0 ? (
          <div className="border border-[#D8CBB8] rounded-xl p-8 text-center">
            <p className="text-sm text-[#5C584F]">Nenhum produto encontrado.</p>
          </div>
        ) : modoVisualizacao === "cards" ? (
          <div className="space-y-4">
            {produtosFiltrados.map((produto) => {
              const { lista: listaIng, alergenos } = obterDetalhesIngredientes(
                produto.ingredientesIds
              );
              const classesImg = obterClassesImagem(
                produto.enquadramentoImagem,
                produto.posicaoImagem
              );

              return (
                <div
                  key={produto.objectId || produto.id}
                  className={`rounded-xl px-7 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5 transition ${
                    !produto.disponivel
                      ? "bg-[#FAF6EC] border-2 border-[#7A4222]"
                      : "bg-[#FAF6EC] border border-[#D4C7B0] hover:border-[#8E5B3E]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    <img
                      src={produto.imagemUrl}
                      alt={produto.nome}
                      className={`w-24 h-24 rounded-xl border border-[#D8CBB8] shrink-0 ${classesImg}`}
                    />

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-xl font-bold text-[#1A1A1A]">{produto.nome}</h2>

                        <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-[#1E2782] text-[#E5BC7B]">
                          {produto.categoria}
                        </span>

                        {!produto.disponivel && (
                          <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-[#7A4222] text-white">
                            Indisponível
                          </span>
                        )}
                      </div>

                      {produto.descricao && (
                        <p className="text-sm text-[#5C584F]">{produto.descricao}</p>
                      )}

                      {/* INGREDIENTES */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E675C] mr-1">
                          INGREDIENTES:
                        </span>
                        {listaIng.map((ing) => (
                          <span
                            key={ing.id}
                            className="text-xs bg-[#EFE7D6] text-[#4A3B2C] px-3 py-0.5 rounded-full font-medium"
                          >
                            {ing.nome}
                          </span>
                        ))}
                      </div>

                      {/* ALÉRGENOS */}
                      {alergenos.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E675C] mr-1">
                            ALÉRGENOS:
                          </span>
                          {alergenos.map((alergeno) => (
                            <span
                              key={alergeno}
                              className="text-xs bg-[#E2B887] text-[#5A3214] px-3 py-0.5 rounded-full font-medium"
                            >
                              {alergeno}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* PREÇO E AÇÕES À DIREITA */}
                  <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                    <div className="text-left md:text-right">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6E675C]">
                        PREÇO
                      </span>
                      <span className="text-xl font-bold text-[#7A4222]">
                        {formatarMoeda(produto.preco)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => abrirModalEditar(produto)}
                        className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-[#1E2782] text-[#1E2782] hover:bg-[#1E2782] hover:text-[#E5BC7B] transition cursor-pointer"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => setProdutoParaExcluir(produto)}
                        className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-[#A63A2B] text-[#A63A2B] hover:bg-[#A63A2B] hover:text-white transition cursor-pointer"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto bg-[#FAF6EC] border border-[#D4C7B0] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8CBB8] text-xs uppercase tracking-wider text-[#6E675C] bg-[#F3ECE0]">
                  <th className="py-3.5 px-5">Produto</th>
                  <th className="py-3.5 px-5">Categoria</th>
                  <th className="py-3.5 px-5">Ingredientes</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5">Preço</th>
                  <th className="py-3.5 px-5 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7DEC8] text-sm">
                {produtosFiltrados.map((produto) => {
                  const { lista: listaIng } = obterDetalhesIngredientes(produto.ingredientesIds);
                  const classesImg = obterClassesImagem(
                    produto.enquadramentoImagem,
                    produto.posicaoImagem
                  );

                  return (
                    <tr key={produto.objectId || produto.id} className="hover:bg-[#F3ECE0]/60">
                      <td className="py-4 px-5 font-semibold">
                        <div className="flex items-center gap-3">
                          <img
                            src={produto.imagemUrl}
                            alt={produto.nome}
                            className={`w-12 h-12 rounded-lg border border-[#D8CBB8] ${classesImg}`}
                          />
                          <span>{produto.nome}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">{produto.categoria}</td>
                      <td className="py-4 px-5">
                        <div className="flex flex-wrap gap-1.5">
                          {listaIng.map((ing) => (
                            <span
                              key={ing.id}
                              className="text-xs bg-[#EFE7D6] text-[#4A3B2C] px-2.5 py-0.5 rounded-full"
                            >
                              {ing.nome}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            produto.disponivel
                              ? "bg-[#E6EFE8] text-[#235C34]"
                              : "bg-[#7A4222] text-white"
                          }`}
                        >
                          {produto.disponivel ? "Disponível" : "Indisponível"}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-bold text-[#7A4222]">
                        {formatarMoeda(produto.preco)}
                      </td>
                      <td className="py-4 px-5 text-right space-x-2">
                        <button
                          onClick={() => abrirModalEditar(produto)}
                          className="text-xs font-semibold px-3 py-1 rounded-lg border border-[#1E2782] text-[#1E2782] hover:bg-[#1E2782] hover:text-[#E5BC7B] transition cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => setProdutoParaExcluir(produto)}
                          className="text-xs font-semibold px-3 py-1 rounded-lg border border-[#A63A2B] text-[#A63A2B] hover:bg-[#A63A2B] hover:text-white transition cursor-pointer"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ==========================================
          MODAL FORMULÁRIO (CADASTRO / EDIÇÃO)
      ========================================== */}
      {modalFormAberto && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-[#FAF6EC] border border-[#8E5B3E]/50 rounded-2xl max-w-lg w-full p-5 max-h-[85vh] overflow-y-auto shadow-xl">
            <h2 className="text-2xl font-serif font-bold text-[#1E2782] mb-1">
              {produtoEditando ? "Editar Produto" : "Novo Produto"}
            </h2>
            <p className="text-xs text-[#5C584F] mb-4">
              Preencha os dados, ajuste a imagem e selecione os ingredientes do item.
            </p>

            {erroForm && (
              <div className="mb-4 text-xs bg-[#FDE8E6] border border-[#A63A2B] text-[#8E281B] px-3.5 py-2 rounded-lg">
                {erroForm}
              </div>
            )}

            <form onSubmit={salvarProduto} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                  Nome do produto
                </label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Cappuccino Tradicional"
                  className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1E2782]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                    Categoria
                  </label>
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1E2782]"
                  >
                    {CATEGORIAS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                    Preço (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    placeholder="14.50"
                    className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1E2782]"
                  />
                </div>
              </div>

              {/* IMAGEM E AJUSTE */}
              <div className="space-y-2.5 p-3 bg-white/70 border border-[#D8CBB8] rounded-xl">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                    Caminho ou link da imagem
                  </label>
                  <input
                    type="text"
                    value={imagemUrl}
                    onChange={(e) => setImagemUrl(e.target.value)}
                    placeholder="/Cappuccino-caseiro.jpg ou https://..."
                    className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1E2782]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                      Ajuste (enquadramento)
                    </label>
                    <select
                      value={enquadramentoImagem}
                      onChange={(e) =>
                        setEnquadramentoImagem(e.target.value as EnquadramentoImagem)
                      }
                      className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1E2782]"
                    >
                      <option value="cover">Preencher card (cover)</option>
                      <option value="contain">Mostrar foto inteira (contain)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                      Posição do foco
                    </label>
                    <select
                      value={posicaoImagem}
                      onChange={(e) => setPosicaoImagem(e.target.value as PosicaoImagem)}
                      className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#1E2782]"
                    >
                      <option value="center">Centro</option>
                      <option value="top">Topo</option>
                      <option value="bottom">Base</option>
                    </select>
                  </div>
                </div>

                {imagemUrl.trim() && (
                  <div className="flex items-center gap-3 pt-1">
                    <img
                      src={imagemUrl.trim()}
                      alt="Prévia do produto"
                      className={`w-16 h-16 rounded-lg border border-[#C8BFA8] shrink-0 ${obterClassesImagem(
                        enquadramentoImagem,
                        posicaoImagem
                      )}`}
                    />
                    <span className="text-[11px] text-[#5C584F]">
                      Prévia com o ajuste atual
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3C3830] mb-1">
                  Descrição breve
                </label>
                <input
                  type="text"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descrição opcional do produto..."
                  className="w-full bg-white border border-[#C8BFA8] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-[#1E2782]"
                />
              </div>

              {/* ESCOLHA DE INGREDIENTES */}
              <div>
                <label className="block text-xs font-semibold text-[#3C3830] mb-1.5">
                  Escolha os ingredientes ({ingredientesSelecionados.length} selecionado
                  {ingredientesSelecionados.length === 1 ? "" : "s"})
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-3 bg-white border border-[#C8BFA8] rounded-xl">
                  {ingredientes.map((ing) => {
                    const marcado = ingredientesSelecionados.includes(ing.id);
                    return (
                      <label
                        key={ing.id}
                        className={`flex items-center justify-between gap-2 p-2 rounded-lg border text-xs cursor-pointer transition ${
                          marcado
                            ? "bg-[#1E2782]/10 border-[#1E2782] text-[#1E2782] font-semibold"
                            : "border-transparent hover:bg-[#FAF6EC]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={marcado}
                            onChange={() => alternarIngrediente(ing.id)}
                            className="accent-[#1E2782]"
                          />
                          <span>{ing.nome}</span>
                        </div>
                        {ing.alergenos.length > 0 && (
                          <span className="text-[10px] bg-[#E2B887] text-[#5A3214] px-1.5 py-0.5 rounded">
                            {ing.alergenos[0]}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[#3C3830] cursor-pointer">
                <input
                  type="checkbox"
                  checked={disponivel}
                  onChange={(e) => setDisponivel(e.target.checked)}
                  className="accent-[#1E2782]"
                />
                Produto disponível para venda no cardápio
              </label>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#E0D6C3]">
                <button
                  type="button"
                  onClick={() => setModalFormAberto(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium border border-[#C8BFA8] text-[#5C584F] hover:bg-[#EFE7D6] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-medium bg-[#1E2782] text-[#E5BC7B] hover:bg-[#161E66] cursor-pointer"
                >
                  {produtoEditando ? "Salvar alterações" : "Cadastrar produto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL DE CONFIRMAÇÃO DE EXCLUSÃO
      ========================================== */}
      {produtoParaExcluir && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-[#FAF6EC] border border-[#8E5B3E]/50 rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-xl font-serif font-bold text-[#7A4222] mb-2">
              Confirmar exclusão
            </h3>
            <p className="text-sm text-[#3C3830] mb-5">
              Tem certeza que deseja excluir o produto{" "}
              <strong>{produtoParaExcluir.nome}</strong>? Essa ação não poderá ser desfeita.
            </p>

            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setProdutoParaExcluir(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-[#C8BFA8] text-[#5C584F] hover:bg-[#EFE7D6] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={confirmarExclusao}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-[#A63A2B] text-white hover:bg-[#8A2E21] cursor-pointer"
              >
                Sim, excluir
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer storeName="Cafeteria" />
    </div>
  );
}