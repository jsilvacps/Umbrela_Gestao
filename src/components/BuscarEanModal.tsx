"use client";

import { useEffect, useState } from "react";
import { buscarEanPorNome, type OpcaoEan } from "@/lib/buscarEan";

type Props = {
  nomeProduto: string;
  onEscolher: (ean: string) => Promise<string | null>; // devolve mensagem de erro, se houver
  onFechar: () => void;
};

export default function BuscarEanModal({ nomeProduto, onEscolher, onFechar }: Props) {
  const [termo, setTermo] = useState(nomeProduto);
  const [opcoes, setOpcoes] = useState<OpcaoEan[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [aviso, setAviso] = useState("");

  async function buscar(texto: string) {
    setBuscando(true);
    setAviso("");
    setOpcoes([]);
    try {
      const lista = await buscarEanPorNome(texto);
      setOpcoes(lista);
      if (lista.length === 0) setAviso("Nenhum código encontrado. Tente um nome mais curto (ex.: só a marca) ou leia a embalagem com o leitor.");
    } catch (e) {
      setAviso((e as Error).message);
    }
    setBuscando(false);
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { buscar(nomeProduto); }, []);

  async function escolher(ean: string) {
    const erro = await onEscolher(ean);
    if (erro) setAviso(erro);
  }

  return (
    <div onClick={onFechar} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.55)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, padding: 18, width: "100%", maxWidth: 520, maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ fontWeight: 900, fontSize: 18, color: "#10243d" }}>Buscar código de barras</div>
        <div style={{ color: "#66758a", fontSize: 13, marginBottom: 10 }}>Produto: {nomeProduto}</div>

        <form onSubmit={(e) => { e.preventDefault(); buscar(termo); }} style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <input placeholder="Nome ou código de barras" value={termo} onChange={(e) => setTermo(e.target.value)} style={{ flex: 1, minWidth: 0, padding: "10px 12px", border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 14 }} />
          <button type="submit" disabled={buscando} style={{ padding: "10px 14px", border: 0, borderRadius: 10, background: "#2563eb", color: "#fff", fontWeight: 800, cursor: "pointer" }}>Buscar</button>
        </form>

        {buscando && <div style={{ color: "#64748b", padding: 8 }}>Procurando… pode levar alguns segundos.</div>}
        {aviso && <div style={{ background: "#fef9c3", border: "1px solid #fde047", borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 8 }}>{aviso}</div>}

        {!buscando && /^\d{8,14}$/.test(termo.trim()) && opcoes.length === 0 && (
          <button type="button" onClick={() => escolher(termo.trim())} style={{ width: "100%", marginBottom: 6, padding: 10, border: 0, borderRadius: 10, background: "#16a34a", color: "#fff", fontWeight: 800, cursor: "pointer" }}>
            Usar o código {termo.trim()} neste produto
          </button>
        )}

        {opcoes.length > 0 && (
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Confira o número com a embalagem antes de escolher.</div>
        )}
        {opcoes.map((o) => (
          <div key={o.ean} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, border: "1px solid #e2e8f0", borderRadius: 10, padding: "9px 12px", marginBottom: 6 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 14 }}>{o.nome}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{[o.marca, o.tamanho].filter(Boolean).join(" · ")}</div>
              <div style={{ fontFamily: "monospace", fontSize: 13 }}>
                {o.ean}
                {o.mesmoTamanho && <span style={{ marginLeft: 8, color: "#15803d", fontWeight: 700 }}>✔ mesmo tamanho</span>}
              </div>
            </div>
            <button type="button" onClick={() => escolher(o.ean)} style={{ padding: "8px 14px", border: 0, borderRadius: 10, background: "#16a34a", color: "#fff", fontWeight: 800, cursor: "pointer" }}>Usar</button>
          </div>
        ))}

        <button type="button" onClick={onFechar} style={{ marginTop: 6, width: "100%", padding: 10, border: "1px solid #cbd5e1", borderRadius: 10, background: "#f8fafc", fontWeight: 700, cursor: "pointer" }}>Fechar</button>
      </div>
    </div>
  );
}
