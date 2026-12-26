"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Cliente = { empresa_id: number; nome_cliente: string | null };
type Resposta = { empresa_id: number; resposta: string | null; ignorada: boolean; respondido_em: string };
type Enviada = { id: number; texto: string; tipo_resposta: string; empresa_id: number | null; ativa: boolean; criado_em: string; respostas: Resposta[] };

const campo: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 8, border: "1px solid #334155", background: "#0f172a", color: "#e2e8f0", fontSize: 14, marginBottom: 10 };
const caixa: React.CSSProperties = { border: "1px solid #334155", background: "#111c30", borderRadius: 12, padding: 16, marginBottom: 16, color: "#e2e8f0" };
const botao: React.CSSProperties = { padding: "10px 16px", border: 0, borderRadius: 8, background: "#16a34a", color: "#fff", fontWeight: 800, cursor: "pointer" };

export default function MasterMensagens({ clientes, onlineIds }: { clientes: Cliente[]; onlineIds: Set<number> }) {
  const [chave, setChave] = useState("");
  const [texto, setTexto] = useState("");
  const [tipo, setTipo] = useState<"longa" | "curta">("longa");
  const [opcoes, setOpcoes] = useState("Sim, Não");
  const [marcados, setMarcados] = useState<number[]>([]);
  const [aberta, setAberta] = useState<number | null>(null);
  const [enviadas, setEnviadas] = useState<Enviada[]>([]);
  const [aviso, setAviso] = useState("");

  const lista = Array.from(new Map(clientes.map((c) => [c.empresa_id, c])).values());
  const todos = lista.length > 0 && marcados.length === lista.length;
  const nomeDe = (id: number) => clientes.find((c) => c.empresa_id === id)?.nome_cliente || `Empresa ${id}`;

  async function carregar() {
    const { data, error } = await supabase.rpc("master_msg_listar", { p_chave: chave });
    if (error) { setAviso(error.message); return false; }
    setEnviadas((data as Enviada[]) || []);
    return true;
  }

  async function enviar() {
    setAviso("");
    const lista_opcoes = opcoes.split(",").map((o) => o.trim()).filter(Boolean);
    if (!texto.trim()) { setAviso("Escreva a mensagem."); return; }
    if (tipo === "curta" && lista_opcoes.length === 0) { setAviso("Informe as opções de resposta."); return; }
    if (marcados.length === 0) { setAviso("Selecione pelo menos um cliente."); return; }
    const para = marcados.length === 1 ? nomeDe(marcados[0]) : `${marcados.length} clientes`;
    if (!confirm(`Enviar esta mensagem para ${para}?`)) return;
    for (const id of marcados) {
      const { error } = await supabase.rpc("master_msg_enviar", { p_chave: chave, p_texto: texto.trim(), p_tipo: tipo, p_opcoes: tipo === "curta" ? lista_opcoes : [], p_empresa_id: id });
      if (error) { setAviso(`Erro ao enviar para ${nomeDe(id)}: ${error.message}`); return; }
    }
    setTexto("");
    setAviso("✅ Mensagem enviada.");
    carregar();
  }

  async function fecharTela(id: number) {
    setAviso("");
    if (!confirm(`Encerrar a tela aberta de ${nomeDe(id)}?`)) return;
    const { error } = await supabase.rpc("master_tela_encerrar", { p_chave: chave, p_empresa_id: id });
    setAviso(error ? error.message : "✅ Pedido enviado. A tela é encerrada em até 30 segundos.");
  }

  async function encerrar(ids: number[]) {
    if (!confirm("Parar de exibir esta mensagem para quem ainda não respondeu?")) return;
    for (const id of ids) {
      const { error } = await supabase.rpc("master_msg_encerrar", { p_chave: chave, p_id: id });
      if (error) { setAviso(error.message); return; }
    }
    carregar();
  }

  // junta os envios da mesma mensagem (um para cada cliente marcado)
  const grupos: Enviada[][] = [];
  for (const m of enviadas) {
    const g = grupos.find((x) => x[0].texto === m.texto && x[0].tipo_resposta === m.tipo_resposta &&
      Math.abs(new Date(x[0].criado_em).getTime() - new Date(m.criado_em).getTime()) < 120_000);
    if (g) g.push(m); else grupos.push([m]);
  }

  return (
    <div style={caixa}>
      <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 10 }}>✉️ Mensagem para os clientes</div>
      <input type="password" autoComplete="new-password" value={chave} onChange={(e) => setChave(e.target.value)} placeholder="Chave de envio" style={campo} />
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={4} placeholder="Escreva a mensagem" style={campo} />
      <select value={tipo} onChange={(e) => setTipo(e.target.value as "longa" | "curta")} style={campo}>
        <option value="longa">Resposta longa (até 1000 caracteres, ou ignorar)</option>
        <option value="curta">Resposta curta (botões)</option>
      </select>
      {tipo === "curta" && <input value={opcoes} onChange={(e) => setOpcoes(e.target.value)} placeholder="Opções separadas por vírgula" style={campo} />}
      <div style={{ border: "1px solid #334155", borderRadius: 8, padding: 10, marginBottom: 10, maxHeight: 200, overflowY: "auto", fontSize: 14 }}>
        <label style={{ display: "flex", gap: 8, fontWeight: 800, cursor: "pointer", paddingBottom: 6 }}>
          <input type="checkbox" checked={todos} onChange={() => setMarcados(todos ? [] : lista.map((c) => c.empresa_id))} />
          Selecionar todos ({marcados.length} marcados)
        </label>
        {lista.map((c) => (
          <label key={c.empresa_id} style={{ display: "flex", gap: 8, cursor: "pointer", padding: "3px 0" }}>
            <input type="checkbox" checked={marcados.includes(c.empresa_id)}
              onChange={() => setMarcados((atual) => atual.includes(c.empresa_id) ? atual.filter((x) => x !== c.empresa_id) : [...atual, c.empresa_id])} />
            {nomeDe(c.empresa_id)}
          </label>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" onClick={enviar} style={botao}>Enviar</button>
        <button type="button" onClick={async () => { setAviso(""); await carregar(); }} style={{ ...botao, background: "#334155" }}>Ver respostas</button>
      </div>
      <div style={{ marginTop: 14, fontSize: 13, fontWeight: 800 }}>🟢 Com o sistema aberto agora</div>
      {onlineIds.size === 0 && <div style={{ fontSize: 13, color: "#64748b" }}>Nenhum cliente online.</div>}
      {Array.from(onlineIds).map((id) => (
        <div key={id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 6, fontSize: 14 }}>
          <span>{nomeDe(id)}</span>
          <button type="button" onClick={() => fecharTela(id)} style={{ ...botao, background: "#7f1d1d", padding: "6px 12px", fontSize: 12 }}>Fechar tela</button>
        </div>
      ))}
      {aviso && <div style={{ marginTop: 10, color: "#fbbf24", fontSize: 13 }}>{aviso}</div>}

      {grupos.map((g) => {
        const m = g[0];
        const expandida = aberta === m.id;
        const respostas = g.flatMap((x) => x.respostas);
        const ativas = g.filter((x) => x.ativa).map((x) => x.id);
        return (
          <div key={m.id} style={{ borderTop: "1px solid #334155", marginTop: 10, paddingTop: 10 }}>
            <button type="button" onClick={() => setAberta(expandida ? null : m.id)}
              style={{ background: "none", border: 0, color: "#e2e8f0", cursor: "pointer", padding: 0, fontSize: 14, fontWeight: 700 }}>
              {expandida ? "▾" : "▸"} {new Date(m.criado_em).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
            </button>
            {expandida && (
              <div style={{ marginTop: 8 }}>
                <div style={{ whiteSpace: "pre-wrap" }}>{m.texto}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", margin: "6px 0" }}>
                  Para: {g.map((x) => (x.empresa_id ? nomeDe(x.empresa_id) : "Todos")).join(", ")} · {ativas.length ? "ativa" : "encerrada"}
                </div>
                {respostas.length === 0 && <div style={{ fontSize: 13, color: "#64748b" }}>Sem respostas ainda.</div>}
                {respostas.map((r) => (
                  <div key={r.empresa_id} style={{ fontSize: 13, background: "#0f172a", borderRadius: 8, padding: "8px 10px", marginTop: 6 }}>
                    <b>{nomeDe(r.empresa_id)}</b>: {r.ignorada ? <i style={{ color: "#94a3b8" }}>ignorou</i> : <span style={{ whiteSpace: "pre-wrap" }}>{r.resposta}</span>}
                  </div>
                ))}
                {ativas.length > 0 && <button type="button" onClick={() => encerrar(ativas)} style={{ ...botao, background: "#7f1d1d", marginTop: 8, padding: "6px 12px", fontSize: 12 }}>Encerrar</button>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
