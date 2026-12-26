# Quarentena

Arquivos que o sistema não usa, guardados antes de excluir de vez.
Para devolver um arquivo, mova-o de volta para o mesmo caminho (sem o `quarentena/`).

| Item | Motivo |
|---|---|
| app/ | cópia antiga das páginas; fazia o site ignorar `src/app` |
| src/components/HeaderCebolao.tsx | ninguém usa |
| src/components/PWAInstallBanner.tsx | ninguém usa (nunca apareceu no site) |
| src/components/PresenceTracker.tsx | substituído por TelaEncerrada.tsx |
| src/app/api/maquininha/ | o sistema usa `src/pages/api/maquininha.ts` |
| logo.png, gerar_manual.py, PDFs e textos antigos | não fazem parte do site |
| local/dist-electron* | instaladores antigos gerados neste computador (fora do GitHub) |
