"use client";

import { useState } from "react";

type Props = {
  nome: string;
  precoCartaoAtivo: boolean;
  onSalvar: (preco: number, precoCartao: number) => Promise<string | null>; // devolve mensagem de erro, se houver
  onSemValor: () => void;
  onFechar: () => void;
};

const mascara = (v: string) =>
  (Number(v.replace(/\D/g, "")) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const numero = (v: string) => Number(v.replace(/\./g, "").replace(",", ".")) || 0;

const campo: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: "11px 12px", border: "1px solid #cbd5e1", borderRadius: 10, fontSize: 20, fontWeight: 800, textAlign: "right", color: "#0f172a", background: "#fff" };
const rotulo: React.CSSProperties = { display: "block", fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 4 };
const cinza: React.CSSProperties = { width: "100%", padding: 10, marginTop: 8, border: "1px solid #cbd5e1", borderRadius: 10, background: "#f8fafc", color: "#0f172a", fontWeight: 700, cursor: "pointer" };

export default function SemPrecoModal(props: Props) {
  const [preco, setPreco] = useState("");
  const [precoCartao, setPrecoCartao] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (salvando) return;
    if (numero(preco) <= 0) { setErro("Informe o valor."); return; }
    setSalvando(true);
    setErro("");
    const mensagem = await props.onSalvar(numero(preco), numero(precoCartao) || numero(preco));
    if (mensagem) { setErro(mensagem); setSalvando(false); }
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
      <form onSubmit={salvar} style={{ background: "#fff", borderRadius: 16, padding: 20, width: "100%", maxWidth: 420 }}>
        <div style={{ fontWeight: 900, fontSize: 20, color: "#b45309" }}>Produto sem valor</div>
        <div style={{ color: "#334155", margin: "6px 0 14px" }}>
          <b>{props.nome}</b> está sem preço. Deseja adicionar?
        </div>

        {erro && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 10 }}>{erro}</div>}

        <label style={rotulo}>{props.precoCartaoAtivo ? "Preço dinheiro" : "Preço de venda"}</label>
        <input autoFocus value={preco} inputMode="numeric" placeholder="0,00" onChange={(e) => setPreco(mascara(e.target.value))} style={campo} />
        {props.precoCartaoAtivo && (
          <>
            <label style={{ ...rotulo, marginTop: 10 }}>Preço cartão</label>
            <input value={precoCartao} inputMode="numeric" placeholder="igual ao dinheiro" onChange={(e) => setPrecoCartao(mascara(e.target.value))} style={campo} />
          </>
        )}

        <button type="submit" disabled={salvando} style={{ width: "100%", marginTop: 14, padding: 11, border: 0, borderRadius: 10, background: "#16a34a", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          {salvando ? "Salvando…" : "Salvar e lançar na venda"}
        </button>
        <button type="button" onClick={props.onSemValor} style={cinza}>Lançar sem valor</button>
        <button type="button" onClick={props.onFechar} style={cinza}>Cancelar (Esc)</button>
      </form>
    </div>
  );
}
