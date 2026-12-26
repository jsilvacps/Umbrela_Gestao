-- Mensagens do painel master para os clientes.
-- Só CRIA tabelas e funções novas; não altera nada que já existe.
-- ANTES DE RODAR: troque TROQUE_AQUI (última linha) pela sua chave de envio.

create table if not exists mensagens (
  id            bigint generated always as identity primary key,
  texto         text not null,
  tipo_resposta text not null check (tipo_resposta in ('longa','curta')),
  opcoes        text[] not null default '{}',
  empresa_id    bigint,                      -- vazio = todos os clientes
  ativa         boolean not null default true,
  criado_em     timestamptz not null default now()
);

create table if not exists mensagem_respostas (
  mensagem_id   bigint not null references mensagens(id) on delete cascade,
  empresa_id    bigint not null,
  resposta      text check (char_length(resposta) <= 1000),
  ignorada      boolean not null default false,
  respondido_em timestamptz not null default now(),
  primary key (mensagem_id, empresa_id)
);

create table if not exists mensagens_chave (chave text primary key);

-- acesso somente pelas funções abaixo
alter table mensagens          enable row level security;
alter table mensagem_respostas enable row level security;
alter table mensagens_chave    enable row level security;

create or replace function mensagem_pendente(p_empresa_id bigint)
returns table (id bigint, texto text, tipo_resposta text, opcoes text[])
language sql security definer set search_path = public as $$
  select m.id, m.texto, m.tipo_resposta, m.opcoes from mensagens m
  where m.ativa and (m.empresa_id is null or m.empresa_id = p_empresa_id)
    and not exists (select 1 from mensagem_respostas r where r.mensagem_id = m.id and r.empresa_id = p_empresa_id)
  order by m.id limit 1;
$$;

create or replace function mensagem_responder(p_mensagem_id bigint, p_empresa_id bigint, p_resposta text, p_ignorada boolean)
returns void language sql security definer set search_path = public as $$
  insert into mensagem_respostas (mensagem_id, empresa_id, resposta, ignorada)
  select m.id, p_empresa_id, left(p_resposta, 1000), p_ignorada from mensagens m
  where m.id = p_mensagem_id and (m.empresa_id is null or m.empresa_id = p_empresa_id)
  on conflict do nothing;
$$;

create or replace function master_msg_enviar(p_chave text, p_texto text, p_tipo text, p_opcoes text[], p_empresa_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from mensagens_chave where chave = p_chave) then raise exception 'Chave de envio incorreta'; end if;
  insert into mensagens (texto, tipo_resposta, opcoes, empresa_id) values (p_texto, p_tipo, coalesce(p_opcoes,'{}'), p_empresa_id);
end $$;

create or replace function master_msg_listar(p_chave text)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from mensagens_chave where chave = p_chave) then raise exception 'Chave de envio incorreta'; end if;
  return (select coalesce(json_agg(x order by x.id desc), '[]'::json) from (
    select m.id, m.texto, m.tipo_resposta, m.empresa_id, m.ativa, m.criado_em,
      (select coalesce(json_agg(r order by r.respondido_em desc), '[]'::json)
         from mensagem_respostas r where r.mensagem_id = m.id) as respostas
    from mensagens m) x);
end $$;

create or replace function master_msg_encerrar(p_chave text, p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from mensagens_chave where chave = p_chave) then raise exception 'Chave de envio incorreta'; end if;
  update mensagens set ativa = false where id = p_id;
end $$;

insert into mensagens_chave (chave) values ('TROQUE_AQUI') on conflict do nothing;
