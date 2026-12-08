'use client';

import React from "react";

const WA_DEMO = "https://wa.me/5519994901795?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20demonstra%C3%A7%C3%A3o%20do%20Umbrela%20Gest%C3%A3o%21";

export default function LandingPage() {
  return (
    <main style={{ fontFamily: "Segoe UI, Arial, sans-serif", background: "#fff", color: "#0f172a", overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,.97)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Umbrela Gestão" style={{ height: 34 }} />
          <span style={{ fontWeight: 900, fontSize: 17, color: "#15803d" }}>Umbrela Gestão</span>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a href="/login"
            style={{ color: "#475569", padding: "8px 18px", borderRadius: 999, fontWeight: 600, fontSize: 14, textDecoration: "none", border: "1px solid #e2e8f0" }}>
            Entrar no sistema
          </a>
          <a href={WA_DEMO} target="_blank" rel="noreferrer"
            style={{ background: "#15803d", color: "#fff", padding: "9px 20px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Agendar demonstração
          </a>
        </div>
      </nav>

      {/* ── HERO: texto esquerda + prévia PDV direita ── */}
      <section style={{ background: "linear-gradient(135deg, #052e16 0%, #14532d 60%, #15803d 100%)", color: "#fff", padding: "72px 48px 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 56, alignItems: "center" }}>
          {/* Texto */}
          <div>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,.15)", borderRadius: 999, padding: "5px 18px", fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 22 }}>
              🌿 PARA HORTIFRUTIS E MERCADOS
            </div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px" }}>
              PDV e gestão para hortifrutis e mercados
            </h1>
            <p style={{ fontSize: 17, opacity: 0.85, lineHeight: 1.75, marginBottom: 36 }}>
              Venda por peso ou unidade, controle o fiado e acompanhe as vendas da sua loja — em um só lugar, do celular ou computador.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={WA_DEMO} target="_blank" rel="noreferrer"
                style={{ background: "#25d366", color: "#fff", padding: "14px 28px", borderRadius: 999, fontWeight: 900, fontSize: 15, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Agendar demonstração
              </a>
              <a href="#funcionalidades"
                style={{ background: "rgba(255,255,255,.12)", color: "#fff", padding: "14px 28px", borderRadius: 999, fontWeight: 700, fontSize: 15, textDecoration: "none", border: "1.5px solid rgba(255,255,255,.25)" }}>
                Ver funcionalidades ↓
              </a>
            </div>
          </div>

          {/* Prévia do PDV */}
          <div style={{ background: "#0f172a", borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
            {/* Header PDV */}
            <div style={{ background: "#15803d", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: 13 }}>🌿 Umbrela Gestão</span>
              <span style={{ color: "rgba(255,255,255,.65)", fontSize: 11, letterSpacing: 3 }}>FRENTE DE CAIXA</span>
              <span style={{ color: "#4ade80", fontSize: 11, fontWeight: 700 }}>🟢 Online</span>
            </div>
            {/* Grid 2 colunas */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr" }}>
              {/* Esquerda: adicionar */}
              <div style={{ padding: 14, borderRight: "1px solid #1e293b" }}>
                <div style={{ color: "#64748b", fontSize: 10, fontWeight: 700, marginBottom: 10 }}>ADICIONAR PRODUTO</div>
                {[["Produto / Código","Banana Maçã"],["Peso / Qtd","1.256 kg"],["Valor unitário","R$ 4,00"],["Total do item","R$ 5,02"]].map(([l, v], i) => (
                  <div key={l} style={{ marginBottom: 8 }}>
                    <div style={{ color: "#475569", fontSize: 9, marginBottom: 2 }}>{l}</div>
                    <div style={{ background: "#1e293b", borderRadius: 5, height: 28, display: "flex", alignItems: "center", paddingLeft: 8, color: i === 0 ? "#fff" : "#64748b", fontSize: 12 }}>{v}</div>
                  </div>
                ))}
                <div style={{ background: "#15803d", borderRadius: 7, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 800, marginTop: 6 }}>+ Adicionar (Enter)</div>
              </div>
              {/* Direita: itens */}
              <div style={{ padding: 14 }}>
                <div style={{ color: "#64748b", fontSize: 10, fontWeight: 700, marginBottom: 10 }}>ITENS DA VENDA</div>
                {[["Banana Maçã","1.256 kg","R$ 5,02"],["Laranja Pera","2.000 kg","R$ 8,40"],["Alface Crespa","1 un","R$ 3,50"],["Tomate Grape","0.800 kg","R$ 6,00"]].map(([n, q, t]) => (
                  <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #1e293b", fontSize: 11 }}>
                    <div>
                      <div style={{ color: "#e2e8f0", fontWeight: 600 }}>{n}</div>
                      <div style={{ color: "#475569", fontSize: 10 }}>{q}</div>
                    </div>
                    <div style={{ color: "#4ade80", fontWeight: 800 }}>{t}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Barra total */}
            <div style={{ background: "#14532d", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ color: "rgba(255,255,255,.55)", fontSize: 11 }}>Total · 4 itens</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 22 }}>R$ 22,92</div>
              <div style={{ background: "#1faa4a", borderRadius: 7, padding: "7px 14px", color: "#fff", fontWeight: 800, fontSize: 12 }}>F3 Finalizar</div>
            </div>
            {/* Atalhos */}
            <div style={{ background: "#0f172a", padding: "8px 12px", display: "flex", gap: 6, overflowX: "auto" }}>
              {["F4 Cupons","F5 Fiado","F6 Cancelar","F7 Sangria","F9 Fechar caixa"].map(a => (
                <div key={a} style={{ background: "#1e293b", borderRadius: 5, padding: "4px 8px", color: "#94a3b8", fontSize: 10, fontWeight: 600, whiteSpace: "nowrap" }}>{a}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIFERENCIAIS ── */}
      <section style={{ background: "#f0fdf4", padding: "64px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 12px" }}>O que diferencia o Umbrela Gestão</h2>
            <p style={{ color: "#475569", fontSize: 16, margin: 0 }}>Feito especialmente para o dia a dia do hortifruti e do mercado de bairro</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { icon: "⚖️", titulo: "Venda por peso ou unidade", desc: "Pese na balança, bipe o código ou digite o peso manualmente. O sistema calcula o valor automaticamente." },
              { icon: "🤝", titulo: "Controle de fiado", desc: "Registre compras no fiado, defina limite por cliente e receba com histórico completo de débitos." },
              { icon: "🧾", titulo: "Emissão de NFC-e", desc: "Cupom fiscal eletrônico integrado ao PDV. Conformidade fiscal sem complicação." },
              { icon: "📶", titulo: "Funciona sem internet", desc: "Vendas salvas localmente e sincronizadas automaticamente ao reconectar. Nunca pare de vender." },
              { icon: "📱", titulo: "Acesso pelo celular", desc: "O dono acompanha as vendas e gerencia o sistema de qualquer lugar, pelo celular." },
              { icon: "🔒", titulo: "Controle de operadores", desc: "Cada caixa com seu login. Cancelamentos e operações sensíveis exigem senha do gerente." },
            ].map(f => (
              <div key={f.titulo} style={{ background: "#fff", border: "1px solid #dcfce7", borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 30, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 8, color: "#0f172a" }}>{f.titulo}</div>
                <div style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FUNCIONALIDADES ── */}
      <section id="funcionalidades" style={{ padding: "64px 48px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 12px" }}>Tudo que sua loja precisa</h2>
            <p style={{ color: "#475569", fontSize: 16, margin: 0 }}>Módulos integrados para uma gestão completa</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { icon: "🖥️", titulo: "PDV com atalhos de teclado", desc: "Operação rápida com F2 a F12. Busca por código de barras ou 3 letras do nome do produto." },
              { icon: "📦", titulo: "Cadastro de produtos", desc: "Produtos por peso ou unidade, com código, categoria, preço e foto." },
              { icon: "👥", titulo: "Clientes e fiado", desc: "Histórico de compras, saldo devedor, limite de crédito e recebimento de fiado no PDV." },
              { icon: "📊", titulo: "Relatórios de caixa", desc: "Abertura, sangria, fechamento e resumo de vendas por período." },
              { icon: "🏷️", titulo: "Etiquetas de preço", desc: "Impressão de etiquetas com código de barras, nome e valor." },
              { icon: "⚙️", titulo: "Painel ADM completo", desc: "Configure sua empresa, logo, operadores, permissões e muito mais pelo celular ou computador." },
            ].map(f => (
              <div key={f.titulo} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 14, padding: 22 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8, color: "#0f172a" }}>{f.titulo}</div>
                <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section style={{ background: "linear-gradient(135deg, #052e16 0%, #15803d 100%)", color: "#fff", padding: "80px 48px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 18, lineHeight: 1.15 }}>Agende uma demonstração gratuita</h2>
          <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.75, marginBottom: 36 }}>
            Fale com a gente pelo WhatsApp. Apresentamos o sistema ao vivo, tiramos todas as suas dúvidas e fazemos a implantação com você.
          </p>
          <a href={WA_DEMO} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#25d366", color: "#fff", padding: "18px 40px", borderRadius: 999, fontWeight: 900, fontSize: 18, textDecoration: "none", boxShadow: "0 8px 32px rgba(0,0,0,.25)" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Falar no WhatsApp
          </a>
          <div style={{ marginTop: 20, fontSize: 14, opacity: 0.6 }}>(19) 99490-1795</div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#0f172a", color: "#475569", padding: "28px 48px", textAlign: "center", fontSize: 13 }}>
        <div style={{ marginBottom: 6 }}>
          <span style={{ color: "#15803d", fontWeight: 800 }}>Umbrela Gestão</span> · Sistema de gestão para hortifrutis e mercados
        </div>
        <div>© {new Date().getFullYear()} Umbrela Tecnologia · Todos os direitos reservados</div>
      </footer>

    </main>
  );
}
