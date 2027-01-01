// Writes public/sitemap.xml with the main pages and TMDB's popular and top rated movies.
import { writeFileSync } from 'node:fs'

const SITE_URL = 'https://globalstream.ing'
const PAGES_PER_LIST = 5

const paths = new Set(['/', '/about'])

for (const list of ['popular', 'top_rated']) {
  for (let page = 1; page <= PAGES_PER_LIST; page++) {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${list}?api_key=${process.env.VUE_APP_TMDB_API_KEY}&page=${page}`
    )
    if (!response.ok) throw new Error(`TMDB returned ${response.status}`)
    const { results } = await response.json()
    for (const movie of results) {
      paths.add(`/movie/${movie.id}/${movie.original_language}`)
    }
  }
}

const urls = [...paths].map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
)
console.log(`Wrote ${urls.length} URLs`)
