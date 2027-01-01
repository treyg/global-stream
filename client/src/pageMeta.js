const SITE_NAME = 'Global Stream'
const SITE_URL = 'https://globalstream.ing'
const DEFAULT_TITLE = `${SITE_NAME}: Find Where to Stream Any Movie`
const DEFAULT_DESCRIPTION =
  'Search any movie or TV show and see which streaming services carry it, and in which countries.'

function headElement(selector, tag, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement(tag)
    Object.assign(element, attributes)
    document.head.appendChild(element)
  }
  return element
}

export function setPageMeta({ title, description } = {}) {
  document.title = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
  headElement('meta[name="description"]', 'meta', {
    name: 'description'
  }).content = description || DEFAULT_DESCRIPTION
}

export function setCanonical(path) {
  headElement('link[rel="canonical"]', 'link', {
    rel: 'canonical'
  }).href = SITE_URL + path
}
