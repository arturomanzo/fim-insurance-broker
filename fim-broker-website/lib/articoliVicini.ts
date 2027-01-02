/**
 * Gli articoli da proporre accanto a quello aperto: i successivi della stessa
 * categoria, in cerchio, poi i successivi di tutto il blog se non bastano.
 *
 * In cerchio e non "i più recenti": fino al 02/01/2027 la colonna mostrava
 * ovunque gli stessi quattro articoli, e quasi tutti gli altri ricevevano un
 * solo link interno, quello dell'elenco del blog.
 */
export function articoliVicini<T extends { slug: string; category: string }>(
  posts: readonly T[],
  slug: string,
  quanti: number,
): T[] {
  const i = posts.findIndex((p) => p.slug === slug)
  if (i === -1) return posts.slice(0, quanti)
  const dopo = [...posts.slice(i + 1), ...posts.slice(0, i)]
  const stessa = dopo.filter((p) => p.category === posts[i].category)
  const altre = dopo.filter((p) => p.category !== posts[i].category)
  return [...stessa, ...altre].slice(0, quanti)
}
