"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase, getEmpresaId } from "@/lib/supabaseClient";

type Mensagem = { id: number; texto: string; tipo_resposta: "longa" | "curta"; opcoes: string[] };

const botao: React.CSSProperties = { width: "100%", padding: 12, border: 0, borderRadius: 10, fontWeight: 800, fontSize: 15, cursor: "pointer", background: "#16a34a", color: "#fff" };
const cinza: React.CSSProperties = { ...botao, background: "#e2e8f0", color: "#0f172a", marginTop: 8 };

/** Mensagem enviada pelo painel master: fica na tela até o cliente dar uma resposta. */
export default function MensagemCliente() {
  const pathname = usePathname();
  const [msg, setMsg] = useState<Mensagem | null>(null);
  const [escrevendo, setEscrevendo] = useState(false);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [encerrada, setEncerrada] = useState(false);
  const pedidoVisto = useRef<number | null>(null);
  const fora = !!pathname && (pathname.startsWith("/master") || pathname.startsWith("/ativacao"));

  const procurar = useCallback(async () => {
    const empresa = getEmpresaId();
    if (!empresa) return;
    const { data, error } = await supabase.rpc("mensagem_pendente", { p_empresa_id: empresa });
    if (!error) setMsg((atual) => atual ?? ((data as Mensagem[] | null)?.[0] || null));
  }, []);

  useEffect(() => {
    if (fora) return;
    procurar();
    const timer = setInterval(procurar, 60_000);
    return () => clearInterval(timer);
  }, [fora, pathname, procurar]);

  // pedido do master para encerrar a tela: só vale para telas que já estavam abertas
  useEffect(() => {
    if (fora) return;
    async function verificar() {
      const empresa = getEmpresaId();
      if (!empresa) return;
      const { data, error } = await supabase.rpc("tela_pedido", { p_empresa_id: empresa });
      if (error) return;
      const pedido = Number(data) || 0;
      if (pedidoVisto.current !== null && pedido > pedidoVisto.current) setEncerrada(true);
      pedidoVisto.current = Math.max(pedido, pedidoVisto.current ?? 0);
    }
    verificar();
    const timer = setInterval(verificar, 30_000);
    return () => clearInterval(timer);
  }, [fora]);

  // tentar fechar sem responder mostra o aviso do navegador
  useEffect(() => {
    if (!msg || fora) return;
    const segurar = (e: BeforeUnloadEvent) => {
      setAviso("Selecione uma resposta antes de sair.");
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", segurar);
    return () => window.removeEventListener("beforeunload", segurar);
  }, [msg, fora]);

  async function responder(resposta: string | null, ignorada: boolean) {
    if (!msg || enviando) return;
    setEnviando(true);
    setAviso("");
    const { error } = await supabase.rpc("mensagem_responder", { p_mensagem_id: msg.id, p_empresa_id: getEmpresaId(), p_resposta: resposta, p_ignorada: ignorada });
    setEnviando(false);
    if (error) { setAviso("Não foi possível enviar. Verifique a internet e tente de novo."); return; }
    setMsg(null);
    setEscrevendo(false);
    setTexto("");
    procurar();
  }

  if (fora) return null;
  if (encerrada) {
    return (
      <div data-mensagem-aberta style={{ position: "fixed", inset: 0, zIndex: 6000, background: "#0f172a", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 20, textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: 24 }}>Tela encerrada pelo suporte</div>
        <div style={{ color: "#94a3b8" }}>Para continuar usando o sistema, clique abaixo.</div>
        <button type="button" onClick={() => { setEncerrada(false); procurar(); }} style={{ ...botao, width: 260 }}>Abrir o sistema</button>
      </div>
    );
  }
  if (!msg) return null;

  return (
    <div data-mensagem-aberta style={{ position: "fixed", inset: 0, zIndex: 5000, background: "rgba(15,23,42,.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 22, width: "100%", maxWidth: 480, maxHeight: "92vh", overflowY: "auto" }}>
        <div style={{ fontWeight: 900, fontSize: 19, color: "#10243d", marginBottom: 10 }}>✉️ Mensagem da Umbrela Tecnologia</div>
        <div style={{ whiteSpace: "pre-wrap", color: "#334155", lineHeight: 1.5, marginBottom: 14 }}>{msg.texto}</div>
        {aviso && <div style={{ background: "#fef9c3", border: "1px solid #fde047", borderRadius: 10, padding: 10, fontSize: 13, marginBottom: 10 }}>{aviso}</div>}

        {msg.tipo_resposta === "curta" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {msg.opcoes.map((o) => <button key={o} type="button" disabled={enviando} onClick={() => responder(o, false)} style={botao}>{o}</button>)}
          </div>
        ) : escrevendo ? (
          <>
            <textarea autoFocus value={texto} maxLength={1000} rows={6} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva sua resposta"
              style={{ width: "100%", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: 10, padding: 10, fontSize: 15, color: "#0f172a", background: "#fff" }} />
            <div style={{ textAlign: "right", fontSize: 12, color: "#64748b", marginBottom: 8 }}>{texto.length}/1000</div>
            <button type="button" disabled={enviando || !texto.trim()} onClick={() => responder(texto.trim(), false)} style={{ ...botao, opacity: texto.trim() ? 1 : 0.5 }}>Enviar resposta</button>
            <button type="button" onClick={() => setEscrevendo(false)} style={cinza}>Voltar</button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => setEscrevendo(true)} style={botao}>Deixar resposta (clique aqui)</button>
            <button type="button" disabled={enviando} onClick={() => responder(null, true)} style={cinza}>Ignorar mensagem</button>
          </>
        )}
      </div>
    </div>
  );
}
