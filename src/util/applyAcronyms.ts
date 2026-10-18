/**
 * Uppercases any known acronyms in a camel- or pascal-cased string, e.g. `fetchUrl` -> `fetchURL`.
 * A leading lowercase acronym is kept lowercase, as per JS convention (`urlParser`).
 */
export default function applyAcronyms(string: string, acronyms: string[]) {
  if (acronyms.length === 0) { return string }

  const upperAcronyms = new Set(acronyms.map(a => a.toUpperCase()))
  const tokens = string.match(TOKEN_REGEXP) || []

  return tokens.map((token, index) => {
    if (!upperAcronyms.has(token.toUpperCase())) { return token }
    if (index === 0 && /^[a-z]/.test(token)) { return token.toLowerCase() }
    return token.toUpperCase()
  }).join('')
}

const TOKEN_REGEXP = /[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+|[^a-zA-Z\d]+/g
