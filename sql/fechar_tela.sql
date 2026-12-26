-- Encerrar pelo painel master a tela aberta de um cliente.
-- Rodar DEPOIS de sql/mensagens.sql. Só cria tabela e funções novas.
create table if not exists telas_encerrar (
  id         bigint generated always as identity primary key,
  empresa_id bigint not null,
  criado_em  timestamptz not null default now()
);
alter table telas_encerrar enable row level security;

-- último pedido recente (10 min) para a empresa; 0 = nenhum
create or replace function tela_pedido(p_empresa_id bigint)
returns bigint language sql security definer set search_path = public as $$
  select coalesce(max(id), 0) from telas_encerrar
  where empresa_id = p_empresa_id and criado_em > now() - interval '10 minutes';
$$;

create or replace function master_tela_encerrar(p_chave text, p_empresa_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from mensagens_chave where chave = p_chave) then raise exception 'Chave de envio incorreta'; end if;
  insert into telas_encerrar (empresa_id) values (p_empresa_id);
end $$;
