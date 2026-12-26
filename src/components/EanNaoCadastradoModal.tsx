"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/supabaseClient";

type ProdutoItem = { id: string; nome: string; ean: string | null; preco: number | null };

export type NovoProduto = { nome: string; preco: number; precoCartao: number; unidade: string; categoria: string };

type Props<P extends ProdutoItem> = {
  ean: string;
  nomeBase: string;
  consultando: boolean;
  candidato: P | null;
  produtos: P[];
  precoCartaoAtivo: boolean;
  onVincular: (produto: P) => Promise<string | null>;   // devolve mensagem de erro, se houver
  onCadastrar: (novo: NovoProduto) => Promise<string | null>;
  onFechar: () => void;
};

const semAcento = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const mascara = (v: string) =>
  (Number(v.replace(/\D/g, "")) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const numero = (v: string) => Number(v.replace(/\./g, "").replace(",", ".")) || 0;

const campo: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 15, color: "#0f172a", background: "#fff" };
const rotulo: React.CSSProperties = { display: "block", fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 4 };
const verde: React.CSSProperties = { width: "100%", padding: 11, border: 0, borderRadius: 10, background: "#16a34a", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer" };
const cinza: React.CSSProperties = { width: "100%", padding: 10, border: "1px solid #cbd5e1", borderRadius: 10, background: "#f8fafc", color: "#0f172a", fontWeight: 700, cursor: "pointer" };

export default function EanNaoCadastradoModal<P extends ProdutoItem>(props: Props<P>) {
  const { ean, nomeBase, consultando, candidato, produtos } = props;
  const [aba, setAba] = useState<"opcoes" | "cadastro">("opcoes");
  const [busca, setBusca] = useState("");
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [precoCartao, setPrecoCartao] = useState("");
  const [unidade, setUnidade] = useState("Unidade");
  const [categoria, setCategoria] = useState("");
  const [categorias, setCategorias] = useState<string[]>([]);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  // o nome vindo da base nacional chega depois que a janela já abriu
  useEffect(() => { if (nomeBase) setNome((atual) => atual || nomeBase); }, [nomeBase]);

  useEffect(() => {
    (async () => {
      const [a, b] = await Promise.all([db("categorias_produto").select("nome"), db("produtos").select("categoria")]);
      const nomes = [...(a.data || []).map((c: any) => c.nome), ...(b.data || []).map((p: any) => p.categoria)].filter(Boolean) as string[];
      setCategorias(Array.from(new Set(nomes)).sort((x, y) => x.localeCompare(y, "pt-BR")));
    })();
  }, []);

  const partes = semAcento(busca.trim()).split(/\s+/);
  const encontrados = busca.trim().length < 2 ? [] :
    produtos.filter((p) => !p.ean && partes.every((t) => semAcento(p.nome).includes(t))).slice(0, 8);

  async function executar(acao: () => Promise<string | null>) {
    if (salvando) return;
    setSalvando(true);
    setErro("");
    const mensagem = await acao();
    if (mensagem) { setErro(mensagem); setSalvando(false); }
  }

  function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim()) { setErro("Informe o nome do produto."); return; }
    if (numero(preco) <= 0) { setErro("Informe o preço de venda."); return; }
    executar(() => props.onCadastrar({ nome: nome.trim(), preco: numero(preco), precoCartao: numero(precoCartao) || numero(preco), unidade, categoria }));
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 20, width: "100%", maxWidth: 480, maxHeight: "92vh", overflowY: "auto" }}>
        <div style={{ fontWeight: 900, fontSize: 20, color: "#b91c1c" }}>Código não cadastrado</div>
        <div style={{ color: "#334155", margin: "4px 0 12px" }}>
          EAN <b style={{ fontFamily: "monospace" }}>{ean}</b>
          <div style={{ fontSize: 13, color: "#64748b" }}>
            {consultando ? "Consultando a base nacional…" : nomeBase ? `Na base nacional: ${nomeBase}` : "Não encontrado na base nacional."}
          </div>
        </div>

        {erro && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 10 }}>{erro}</div>}

        {aba === "opcoes" ? (
          <>
            {candidato && (
              <div style={{ border: "2px solid #86efac", background: "#f0fdf4", borderRadius: 12, padding: 12, marginBottom: 12 }}>
                <div style={{ fontSize: 13, color: "#475569" }}>Parece ser este produto do seu cadastro:</div>
                <div style={{ fontWeight: 800, color: "#0f172a", margin: "4px 0 10px" }}>{candidato.nome}</div>
                <button type="button" disabled={salvando} style={verde} onClick={() => executar(() => props.onVincular(candidato))}>Vincular e lançar</button>
              </div>
            )}

            <label style={rotulo}>Já está cadastrado? Busque pelo nome para vincular</label>
            <input autoFocus value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Digite o nome do produto" style={campo} />
            {encontrados.map((p) => (
              <button key={p.id} type="button" disabled={salvando} onClick={() => executar(() => props.onVincular(p))}
                style={{ ...cinza, textAlign: "left", marginTop: 6 }}>
                🔗 {p.nome}
              </button>
            ))}
            {busca.trim().length >= 2 && encontrados.length === 0 && (
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>Nenhum produto sem EAN com esse nome.</div>
            )}

            <button type="button" style={{ ...verde, background: "#2563eb", marginTop: 14 }}
              onClick={() => { setNome((atual) => atual || busca.trim()); setErro(""); setAba("cadastro"); }}>
              ➕ Cadastrar novo produto
            </button>
            <button type="button" onClick={props.onFechar} style={{ ...cinza, marginTop: 8 }}>Cancelar (Esc)</button>
          </>
        ) : (
          <form onSubmit={cadastrar}>
            <label style={rotulo}>Nome do produto</label>
            <input autoFocus value={nome} onChange={(e) => setNome(e.target.value)} style={{ ...campo, marginBottom: 10 }} />

            <div style={{ display: "grid", gridTemplateColumns: props.precoCartaoAtivo ? "1fr 1fr" : "1fr", gap: 10, marginBottom: 10 }}>
              <div>
                <label style={rotulo}>{props.precoCartaoAtivo ? "Preço dinheiro" : "Preço de venda"}</label>
                <input value={preco} inputMode="numeric" placeholder="0,00" onChange={(e) => setPreco(mascara(e.target.value))} style={campo} />
              </div>
              {props.precoCartaoAtivo && (
                <div>
                  <label style={rotulo}>Preço cartão</label>
                  <input value={precoCartao} inputMode="numeric" placeholder="igual ao dinheiro" onChange={(e) => setPrecoCartao(mascara(e.target.value))} style={campo} />
                </div>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              <div>
                <label style={rotulo}>Unidade de venda</label>
                <select value={unidade} onChange={(e) => setUnidade(e.target.value)} style={campo}>
                  {["Unidade", "Kg", "g", "Caixa", "Bandeja"].map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label style={rotulo}>Categoria</label>
                <select value={categoria} onChange={(e) => setCategoria(e.target.value)} style={campo}>
                  <option value="">Sem categoria</option>
                  {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <button type="submit" disabled={salvando} style={verde}>{salvando ? "Salvando…" : "Salvar e lançar na venda"}</button>
            <button type="button" onClick={() => { setErro(""); setAba("opcoes"); }} style={{ ...cinza, marginTop: 8 }}>Voltar</button>
          </form>
        )}
      </div>
    </div>
  );
}
