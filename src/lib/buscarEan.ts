/** Busca códigos de barras pela descrição na base pública Open Food Facts. */
export type OpcaoEan = { ean: string; nome: string; marca: string; tamanho: string; mesmoTamanho: boolean };

const normalizar = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "275 ML" → "275ml", "1,5 L" → "1500ml", "1 kg" → "1000g" */
function medida(texto: string): string {
  const m = normalizar(texto).match(/(\d+(?:[.,]\d+)?)\s*(ml|kg|lt|l|g)\b/);
  if (!m) return "";
  const n = parseFloat(m[1].replace(",", "."));
  if (m[2] === "l" || m[2] === "lt") return `${Math.round(n * 1000)}ml`;
  if (m[2] === "kg") return `${Math.round(n * 1000)}g`;
  return `${Math.round(n)}${m[2]}`;
}

async function consultar(termos: string) {
  const url = "https://br.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=30" +
    `&fields=code,product_name,product_name_pt,brands,quantity&search_terms=${encodeURIComponent(termos)}`;
  for (let tentativa = 0; tentativa < 2; tentativa++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (res.ok) return ((await res.json()).products || []) as any[];
    } catch { /* tenta de novo */ }
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error("A base de códigos não respondeu. Tente de novo em instantes.");
}

async function buscarPorCodigo(codigo: string): Promise<OpcaoEan[]> {
  const url = `https://world.openfoodfacts.org/api/v2/product/${codigo}.json?fields=product_name,product_name_pt,brands,quantity`;
  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(12000) });
  } catch {
    throw new Error("A base de códigos não respondeu. Tente de novo em instantes.");
  }
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("A base de códigos não respondeu. Tente de novo em instantes.");
  const p = (await res.json()).product;
  const nome = String(p?.product_name_pt || p?.product_name || "").trim();
  if (!nome) return [];
  return [{ ean: codigo, nome, marca: String(p.brands || "").trim(), tamanho: String(p.quantity || "").trim(), mesmoTamanho: false }];
}

export async function buscarEanPorNome(descricao: string): Promise<OpcaoEan[]> {
  // se digitou só números, procura pelo código
  const codigo = descricao.replace(/[*\s]/g, "");
  if (/^\d{8,14}$/.test(codigo)) return buscarPorCodigo(codigo);

  const tamanho = medida(descricao);
  const palavras = descricao
    .replace(/\d+(?:[.,]\d+)?\s*(ml|kg|lt|l|g)\b/gi, " ")
    .split(/[^\p{L}\p{N}]+/u)
    .filter((p) => p.length > 1);
  if (palavras.length === 0) return [];

  // se o nome inteiro não achar nada, tenta com menos palavras
  let produtos = await consultar(palavras.join(" "));
  if (produtos.length === 0 && palavras.length > 2) produtos = await consultar(palavras.slice(0, 2).join(" "));

  const vistos = new Set<string>();
  const pontos = (o: OpcaoEan) => {
    const texto = normalizar(`${o.nome} ${o.marca}`);
    return palavras.filter((p) => texto.includes(normalizar(p))).length + (o.mesmoTamanho ? 2 : 0);
  };

  return produtos
    .map((p) => {
      const nome = String(p.product_name_pt || p.product_name || "").trim();
      const tam = String(p.quantity || "").trim();
      return {
        ean: String(p.code || ""),
        nome,
        marca: String(p.brands || "").trim(),
        tamanho: tam,
        mesmoTamanho: !!tamanho && (medida(tam) || medida(nome)) === tamanho,
      };
    })
    .filter((o) => o.nome && /^\d{8,14}$/.test(o.ean) && !vistos.has(o.ean) && !!vistos.add(o.ean))
    .sort((a, b) => pontos(b) - pontos(a))
    .slice(0, 8);
}
