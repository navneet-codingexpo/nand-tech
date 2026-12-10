/**
 * Clean URL map: slug → public path (no .html, no /pages prefix).
 * File on disk remains pages/{slug}.html
 */
export const routes = {
  // Company
  'about-us': '/about-us',
  contact: '/contact',
  'r-and-d': '/r-and-d',
  careers: '/careers',
  'current-openings': '/careers/current-openings',

  // Projects
  'projects-impact': '/projects-impact',
  'our-projects': '/projects/our-projects',
  'project-locations': '/projects/locations',
  'impact-stories': '/projects/impact-stories',

  // Products
  'water-products': '/products/water-products',
  'domestic-drinking-water-solution': '/products/water-products/domestic',
  'domestic-alkaline-water-ionizers': '/products/water-products/domestic/alkaline-ionizers',
  'domestic-hydrogen-water': '/products/water-products/domestic/hydrogen',
  'commercial-drinking-water': '/products/water-products/commercial',
  'industrial-drinking-water': '/products/water-products/industrial',
  'water-atm': '/products/water-atm',
  'solar-products': '/products/solar-products',
  'solar-water-pumps': '/products/solar-products/water-pumps',
  'rooftop-solar-systems': '/products/solar-products/rooftop',
  'solar-ev-charging': '/products/solar-products/ev-charging',
  'solar-street-outdoor-lighting': '/products/solar-products/street-lighting',
  'solar-power-energy-storage': '/products/solar-products/energy-storage',
  'solar-agriculture-solutions': '/products/solar-products/agriculture',
  'solar-infrastructure': '/products/solar-products/infrastructure',
  'water-service-products': '/products/water-service',
  'water-chiller-systems': '/products/water-service/chillers',
  'insulated-water-jugs': '/products/water-service/jugs',
  'water-containers-cans': '/products/water-service/containers',
  'iot-products': '/products/iot-products',
  'water-infrastructure': '/products/water-infrastructure',
  'digital-products': '/products/digital-products',

  // Solutions
  'clean-drinking-water': '/solutions/clean-drinking-water',
  'climate-resilient-water': '/solutions/climate-resilient-water',
  'smart-water-management': '/solutions/smart-water-management',
  'renewable-energy': '/solutions/renewable-energy',
  'waste-management': '/solutions/waste-management',
  'digital-technology': '/solutions/digital-technology',

  // Technology
  'iot-smart-devices': '/technology/iot-smart-devices',
  'remote-monitoring': '/technology/remote-monitoring',
  'automation-control': '/technology/automation-control',
  'ai-analytics': '/technology/ai-analytics',
  nems: '/technology/nems',

  // Partner Solutions
  'aav-adopt-a-village': '/partner-solutions/aav-adopt-a-village',
  'aas-adopt-a-school': '/partner-solutions/aas-adopt-a-school',
  'aas-adopt-a-slum': '/partner-solutions/aas-adopt-a-slum',
  'government-programmes': '/partner-solutions/government-programmes',

  // Partner Program
  'channel-partner': '/partner-program/channel-partner',
  dealer: '/partner-program/dealer',
  franchisee: '/partner-program/franchisee',

  // Resources
  video: '/resources/video',
  blog: '/resources/blog',
  brochures: '/resources/brochures',
  downloads: '/resources/downloads',
}

/** @type {Record<string, string>} */
export const pathToSlug = Object.fromEntries(
  Object.entries(routes).map(([slug, path]) => [path, slug]),
)

export function pathFor(slug) {
  return routes[slug] || `/pages/${slug}.html`
}

export function slugFromPath(pathname = '/') {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/' || clean === '/index.html') return null
  if (pathToSlug[clean]) return pathToSlug[clean]
  const legacy = clean.match(/^\/pages\/([a-z0-9-]+)\.html$/)
  return legacy ? legacy[1] : null
}

export function fileForSlug(slug) {
  return `/pages/${slug}.html`
}
