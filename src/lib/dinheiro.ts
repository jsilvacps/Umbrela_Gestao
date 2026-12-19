/** Arredonda um valor em reais para 2 casas (centavos). */
export function centavos(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}
