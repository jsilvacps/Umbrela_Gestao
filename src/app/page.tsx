'use client';

import React from "react";

const WA = "https://wa.me/5519994901795?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Umbrela%20Gest%C3%A3o%21";

export default function LandingPage() {
  return (
    <main style={{ fontFamily: "Segoe UI, Arial, sans-serif", background: "#fff", color: "#0f172a", overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Umbrela Gestão" style={{ height: 36 }} />
          <span style={{ fontWeight: 900, fontSize: 18, color: "#15803d" }}>Umbrela Gestão</span>
        </div>
        <a href={WA} target="_blank" rel="noreferrer"
          style={{ background: "#15803d", color: "#fff", padding: "9px 22px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
          💬 Falar no WhatsApp
        </a>
      </nav>

      {/* ── HERO ── */}
      <section style={{ background: "linear-gradient(135deg, #052e16 0%, #14532d 60%, #15803d 100%)", color: "#fff", padding: "80px 48px 100px", textAlign: "center" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,.15)", borderRadius: 999, padding: "6px 20px", fontSize: 13, fontWeight: 700, letterSpacing: 1, marginBottom: 24 }}>
            🌿 SISTEMA DE GESTÃO PARA HORTIFRUTIS E MERCADOS
          </div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 24px" }}>
            Controle total do seu negócio, do caixa ao estoque
          </h1>
          <p style={{ fontSize: 18, opacity: 0.85, lineHeight: 1.7, marginBottom: 40, maxWidth: 580, margin: "0 auto 40px" }}>
            PDV moderno, gestão de clientes, fiado, relatórios e muito mais — tudo em um só lugar, acessível de qualquer dispositivo.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={WA} target="_blank" rel="noreferrer"
              style={{ background: "#fff", color: "#15803d", padding: "14px 32px", borderRadius: 999, fontWeight: 900, fontSize: 16, textDecoration: "none", boxShadow: "0 8px 24px rgba(0,0,0,.2)" }}>
              💬 Quero conhecer
            </a>
            <a href="#funcionalidades"
              style={{ background: "rgba(255,255,255,.15)", color: "#fff", padding: "14px 32px", borderRadius: 999, fontWeight: 700, fontSize: 16, textDecoration: "none", border: "1.5px solid rgba(255,255,255,.3)" }}>
              Ver funcionalidades ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── MOCKUP PDV ── */}
      <section style={{ background: "#f0fdf4", padding: "80px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ color: "#15803d", fontWeight: 800, fontSize: 13, letterSpacing: 1, marginBottom: 12 }}>FRENTE DE CAIXA</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15, marginBottom: 20 }}>PDV rápido e intuitivo para o operador</h2>
            <p style={{ color: "#475569", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              Bipe o código ou digite 3 letras para buscar o produto. O sistema preenche o preço automaticamente. Finalização de venda em segundos, com suporte a fiado, cupom fiscal e múltiplas formas de pagamento.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {["Busca inteligente de produtos (ignora ç/c)", "Peso e valor unitário automático", "Finalizar venda com F3 — sem mouse", "Sangria, fechamento e relatórios de caixa", "Funciona offline e sincroniza ao reconectar"].map(f => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "#334155" }}>
                  <span style={{ color: "#15803d", fontSize: 18, flexShrink: 0 }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
          {/* Mockup visual do PDV */}
          <div style={{ background: "#0f172a", borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,.18)" }}>
            <div style={{ background: "#15803d", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>🌿 Horti Gestão</span>
              <span style={{ color: "rgba(255,255,255,.7)", fontSize: 12, letterSpacing: 4 }}>FRENTE DE CAIXA</span>
              <span style={{ color: "#4ade80", fontSize: 12, fontWeight: 700 }}>🟢 Online</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr" }}>
              <div style={{ padding: 16, borderRight: "1px solid #1e293b" }}>
                <div style={{ color: "#94a3b8", fontSize: 11, fontWeight: 700, marginBottom: 12 }}>ADICIONAR PRODUTO</div>
                {["Produto / Código", "Peso / Quantidade", "Valor unitário", "Total do item"].map((l, i) => (
                  <div key={l} style={{ marginBottom: 10 }}>
                    <div style={{ color: "#64748b", fontSize: 10, marginBottom: 3 }}>{l}</div>
                    <div style={{ background: "#1e293b", borderRadius: 6, height: 32, display: "flex", alignItems: "center", paddingLeft: 10, color: i === 0 ? "#fff" : "#475569", fontSize: 13 }}>
                      {i === 0 ? "Banana Maçã" : i === 1 ? "1.256 kg" : i === 2 ? "R$ 4,00" : "R$ 5,02"}
                    </div>
                  </div>
                ))}
                <div style={{ background: "#15803d", borderRadius: 8, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 800, marginTop: 8 }}>
                  + Adicionar (Enter)
                </div>
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ color: "#94a3b8", fontSize: 11, fontWeight: 700, marginBottom: 12 }}>ITENS DA VENDA</div>
                {[["Banana Maçã", "1.256 kg", "R$ 5,02"], ["Laranja Pera", "2.000 kg", "R$ 8,40"], ["Alface Crespa", "1 un", "R$ 3,50"]].map(([n, q, t]) => (
                  <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e293b", fontSize: 12 }}>
                    <div>
                      <div style={{ color: "#e2e8f0", fontWeight: 600 }}>{n}</div>
                      <div style={{ color: "#475569", fontSize: 11 }}>{q}</div>
                    </div>
                    <div style={{ color: "#4ade80", fontWeight: 800 }}>{t}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "#14532d", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ color: "rgba(255,255,255,.6)", fontSize: 12 }}>Total da venda · 3 itens</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 24 }}>R$ 16,92</div>
              <div style={{ background: "#1faa4a", borderRadius: 8, padding: "8px 16px", color: "#fff", fontWeight: 800, fontSize: 13 }}>F3 Finalizar</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FUNCIONALIDADES ── */}
      <section id="funcionalidades" style={{ padding: "80px 48px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ color: "#15803d", fontWeight: 800, fontSize: 13, letterSpacing: 1, marginBottom: 10 }}>FUNCIONALIDADES</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, margin: 0 }}>Tudo que seu negócio precisa</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { icon: "🖥️", titulo: "PDV Moderno", desc: "Frente de caixa rápida e intuitiva com atalhos de teclado, busca inteligente e suporte a leitor de código de barras." },
              { icon: "👥", titulo: "Gestão de Clientes", desc: "Cadastro completo, histórico de compras, controle de fiado e limite de crédito por cliente." },
              { icon: "📦", titulo: "Produtos e Estoque", desc: "Cadastro de produtos com código, unidade, preço e categoria. Suporte a produtos por peso e por unidade." },
              { icon: "🧾", titulo: "Cupom Fiscal (NFC-e)", desc: "Emissão de nota fiscal eletrônica integrada ao PDV, com configuração simplificada." },
              { icon: "📊", titulo: "Relatórios", desc: "Relatórios de vendas, fechamento de caixa, sangria, recebimento de fiado e histórico completo." },
              { icon: "🏷️", titulo: "Etiquetas de Preço", desc: "Impressão de etiquetas com código de barras, nome e preço direto do sistema." },
              { icon: "📱", titulo: "Acesso pelo Celular", desc: "Painel ADM totalmente responsivo. Consulte vendas e configure o sistema do seu smartphone." },
              { icon: "🔒", titulo: "Controle de Acesso", desc: "Operadores com senha, níveis de permissão e log de ações. Cancelamento de item exige senha ADM." },
              { icon: "☁️", titulo: "Online e Offline", desc: "Funciona mesmo sem internet. As vendas ficam salvas localmente e sincronizam ao reconectar." },
            ].map(f => (
              <div key={f.titulo} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, padding: 28 }}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 10, color: "#0f172a" }}>{f.titulo}</div>
                <div style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAINEL ADM MOCKUP ── */}
      <section style={{ background: "#f0fdf4", padding: "80px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          {/* Mockup ADM */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0", overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,.08)" }}>
            <div style={{ background: "#1e293b", padding: "14px 20px", display: "flex", gap: 6 }}>
              {["#ef4444","#fbbf24","#4ade80"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: 999, background: c }} />)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", minHeight: 300 }}>
              <div style={{ background: "#f8fafc", borderRight: "1px solid #e2e8f0", padding: 16 }}>
                <div style={{ fontWeight: 800, fontSize: 13, color: "#15803d", marginBottom: 20 }}>🌿 Painel ADM</div>
                {["📊 Visão geral","📦 Produtos","👥 Clientes","📈 Relatórios","⚙️ Configurações"].map((item, i) => (
                  <div key={item} style={{ padding: "9px 12px", borderRadius: 8, fontSize: 13, fontWeight: i === 0 ? 700 : 400, background: i === 0 ? "#dcfce7" : "transparent", color: i === 0 ? "#15803d" : "#64748b", marginBottom: 4 }}>
                    {item}
                  </div>
                ))}
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Visão geral</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {[["R$ 2.847,50","Vendas hoje","#15803d"], ["38","Itens vendidos","#1d4ed8"]].map(([v, l, c]) => (
                    <div key={l} style={{ background: "#f8fafc", borderRadius: 10, padding: 14, border: "1px solid #e2e8f0" }}>
                      <div style={{ fontSize: 20, fontWeight: 900, color: c as string }}>{v}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14, border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>Últimas vendas</div>
                  {[["Banana Maçã 1.256kg","R$ 5,02"],["Laranja Pera 2kg","R$ 8,40"],["Alface 1un","R$ 3,50"]].map(([n, v]) => (
                    <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: "1px solid #f1f5f9" }}>
                      <span style={{ color: "#334155" }}>{n}</span>
                      <span style={{ fontWeight: 700, color: "#15803d" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div style={{ color: "#15803d", fontWeight: 800, fontSize: 13, letterSpacing: 1, marginBottom: 12 }}>PAINEL ADMINISTRATIVO</div>
            <h2 style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.15, marginBottom: 20 }}>Gestão completa na palma da mão</h2>
            <p style={{ color: "#475569", fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
              Acesse pelo celular ou computador. Veja as vendas do dia, gerencie produtos, consulte o histórico de clientes e configure o sistema — tudo sem precisar estar na loja.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {["Dashboard com resumo do dia em tempo real", "Gestão de operadores e permissões", "Configuração de logo e dados da empresa", "Relatórios de caixa e vendas exportáveis", "Acesso pelo celular, tablet ou computador"].map(f => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: "#334155" }}>
                  <span style={{ color: "#15803d", fontSize: 18, flexShrink: 0 }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "linear-gradient(135deg, #052e16 0%, #15803d 100%)", color: "#fff", padding: "80px 48px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, marginBottom: 20, lineHeight: 1.15 }}>Pronto para modernizar sua gestão?</h2>
          <p style={{ fontSize: 17, opacity: 0.85, lineHeight: 1.7, marginBottom: 40 }}>
            Entre em contato agora pelo WhatsApp. Nosso time apresenta o sistema, tira suas dúvidas e faz a implantação com você.
          </p>
          <a href={WA} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#25d366", color: "#fff", padding: "18px 40px", borderRadius: 999, fontWeight: 900, fontSize: 18, textDecoration: "none", boxShadow: "0 8px 32px rgba(0,0,0,.25)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Falar no WhatsApp agora
          </a>
          <div style={{ marginTop: 24, fontSize: 14, opacity: 0.6 }}>(19) 99490-1795</div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0f172a", color: "#475569", padding: "32px 48px", textAlign: "center", fontSize: 13 }}>
        <div style={{ marginBottom: 8 }}>
          <span style={{ color: "#15803d", fontWeight: 800 }}>Umbrela Gestão</span> · Sistema de gestão para hortifrutis e mercados
        </div>
        <div>© {new Date().getFullYear()} Umbrela Tecnologia · Todos os direitos reservados</div>
      </footer>

    </main>
  );
}
