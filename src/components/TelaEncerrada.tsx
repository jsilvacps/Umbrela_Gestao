"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase, getEmpresaId } from "@/lib/supabaseClient";

/** Informa que o sistema está aberto e cobre a tela quando o painel master pede. */
export default function TelaEncerrada() {
  const pathname = usePathname();
  const [encerrada, setEncerrada] = useState(false);
  const pedidoVisto = useRef<number | null>(null);
  const fora = !!pathname && pathname.startsWith("/master");

  useEffect(() => {
    if (fora) return;
    let ultimoAviso = 0;
    async function verificar() {
      const empresa = getEmpresaId();
      if (!empresa) return;
      if (Date.now() - ultimoAviso > 55_000) {
        ultimoAviso = Date.now();
        fetch("/api/ping", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ empresa_id: empresa }) }).catch(() => {});
      }
      const { data, error } = await supabase.rpc("tela_pedido", { p_empresa_id: empresa });
      if (error) return;
      const pedido = Number(data) || 0;
      // só vale para telas que já estavam abertas quando o pedido foi feito
      if (pedidoVisto.current !== null && pedido > pedidoVisto.current) setEncerrada(true);
      pedidoVisto.current = Math.max(pedido, pedidoVisto.current ?? 0);
    }
    verificar();
    const timer = setInterval(verificar, 30_000);
    return () => clearInterval(timer);
  }, [fora]);

  if (fora || !encerrada) return null;

  return (
    <div data-mensagem-aberta style={{ position: "fixed", inset: 0, zIndex: 6000, background: "#0f172a", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 20, textAlign: "center" }}>
      <div style={{ fontWeight: 900, fontSize: 24 }}>Tela encerrada pelo suporte</div>
      <div style={{ color: "#94a3b8" }}>Para continuar usando o sistema, clique abaixo.</div>
      <button type="button" onClick={() => setEncerrada(false)} style={{ width: 260, padding: 12, border: 0, borderRadius: 10, fontWeight: 800, fontSize: 15, cursor: "pointer", background: "#16a34a", color: "#fff" }}>Abrir o sistema</button>
    </div>
  );
}
