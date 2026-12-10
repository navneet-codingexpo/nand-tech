import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pathFor } from '../src/routes.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const pagesDir = join(__dirname, '..', 'pages')
mkdirSync(pagesDir, { recursive: true })

const pages = [
  {
    slug: 'water-products',
    title: 'Water Products',
    category: 'Products',
    badge: 'Water Purification',
    lead: 'Comprehensive water purification and filtration systems engineered for homes, institutions, commercial sites, and industrial projects.',
    image: '/images/hero-ro.png',
    imageAlt: 'NATPL reverse osmosis water purification plant',
    overview: [
      'NATPL designs and delivers end-to-end drinking water systems—from compact domestic units to high-capacity industrial plants—with strong emphasis on reliability, serviceability, and smart monitoring.',
      'Our water product range covers RO/UV purification, alkaline and hydrogen options, commercial dispensers, and industrial process water setups backed by PLC-HMI controls where needed.',
    ],
    features: [
      ['Multi-stage purification', 'Sediment, carbon, RO/UV, and mineral balancing stages tailored to source water quality.'],
      ['Smart plant control', 'Optional PLC-HMI panels for flow, pressure, and operational status visibility.'],
      ['Scalable capacity', 'Modular designs that grow from household demand to institutional and industrial loads.'],
      ['Service-ready design', 'Accessible skids, standardized spares, and support for long-term uptime.'],
    ],
    applications: ['Homes & apartments', 'Offices & campuses', 'Hotels & hospitals', 'Factories & project sites', 'Community water programmes'],
    related: [
      ['domestic-drinking-water-solution', 'Domestic Drinking Water'],
      ['commercial-drinking-water', 'Commercial Drinking Water'],
      ['industrial-drinking-water', 'Industrial Drinking Water'],
      ['water-atm', 'Water ATM'],
    ],
  },
  {
    slug: 'domestic-drinking-water-solution',
    title: 'Domestic Drinking Water Solution',
    category: 'Water Products',
    badge: 'Home & Residential',
    lead: 'Safe, reliable drinking water systems designed for homes, apartments, and residential communities.',
    image: '/images/product-water.webp',
    imageAlt: 'Domestic drinking water purification system',
    overview: [
      'Our domestic range focuses on everyday drinking water quality—removing dissolved solids, chlorine taste, and common contaminants while keeping systems compact and easy to maintain.',
      'Choose standard RO purification or upgrade to alkaline and hydrogen-enriched options for wellness-focused households.',
    ],
    features: [
      ['Compact footprints', 'Wall-mount and under-sink friendly layouts for modern kitchens.'],
      ['Consistent taste & safety', 'Multi-stage filtration tuned for municipal and borewell feed water.'],
      ['Low maintenance', 'Clear filter change intervals and readily available consumables.'],
      ['Family-ready capacity', 'Sized for daily cooking, drinking, and guest demand.'],
    ],
    applications: ['Individual homes', 'Apartments', 'Residential societies', 'Small offices'],
    related: [
      ['domestic-alkaline-water-ionizers', 'Alkaline Water Ionizers'],
      ['domestic-hydrogen-water', 'Domestic Hydrogen Water'],
      ['water-products', 'All Water Products'],
    ],
  },
  {
    slug: 'domestic-alkaline-water-ionizers',
    title: 'Domestic Alkaline Water Ionizers',
    category: 'Water Products',
    badge: 'Wellness Water',
    lead: 'Alkaline water ionizer solutions that support healthier everyday hydration at home.',
    image: '/images/product-water.webp',
    imageAlt: 'Domestic alkaline water ionizer',
    overview: [
      'Alkaline ionizers help households access pH-balanced drinking water with mineral support as part of a daily wellness routine.',
      'NATPL systems integrate purification with ionization so families get both cleanliness and preferred alkaline profiles.',
    ],
    features: [
      ['pH selection', 'Adjustable alkaline levels for drinking preferences.'],
      ['Purified feed water', 'Ionization paired with upstream purification for safer output.'],
      ['Everyday convenience', 'Simple controls suited for kitchen use.'],
      ['After-sales support', 'Guidance on filters, electrodes, and routine care.'],
    ],
    applications: ['Health-conscious homes', 'Wellness clinics', 'Premium residential projects'],
    related: [
      ['domestic-drinking-water-solution', 'Domestic Drinking Water'],
      ['domestic-hydrogen-water', 'Domestic Hydrogen Water'],
    ],
  },
  {
    slug: 'domestic-hydrogen-water',
    title: 'Domestic Hydrogen Water',
    category: 'Water Products',
    badge: 'Hydrogen Enrichment',
    lead: 'Hydrogen-enriched water systems for domestic use with a focus on purity and wellness.',
    image: '/images/product-water.webp',
    imageAlt: 'Domestic hydrogen water system',
    overview: [
      'Hydrogen water systems enrich purified drinking water with molecular hydrogen for households seeking advanced hydration options.',
      'We pair enrichment with reliable purification so hydrogen water remains clean, practical, and easy to integrate into daily use.',
    ],
    features: [
      ['Purify then enrich', 'Hydrogen generation after core purification stages.'],
      ['Home-ready operation', 'Quiet, compact systems for residential settings.'],
      ['Consistent output', 'Designed for regular drinking and refill habits.'],
      ['Support & training', 'Clear usage guidance for families and facility managers.'],
    ],
    applications: ['Premium homes', 'Wellness centres', 'Boutique hospitality'],
    related: [
      ['domestic-drinking-water-solution', 'Domestic Drinking Water'],
      ['domestic-alkaline-water-ionizers', 'Alkaline Water Ionizers'],
    ],
  },
  {
    slug: 'commercial-drinking-water',
    title: 'Commercial Drinking Water',
    category: 'Water Products',
    badge: 'Business & Institutions',
    lead: 'Scalable drinking water solutions for offices, institutions, hotels, hospitals, and commercial facilities.',
    image: '/images/hero-ro.png',
    imageAlt: 'Commercial drinking water purification plant',
    overview: [
      'Commercial sites need dependable water quality for staff, guests, and operations—without constant supervision.',
      'NATPL commercial systems combine purification capacity with optional chilling, dispensing, and monitoring for high-traffic environments.',
    ],
    features: [
      ['High daily throughput', 'Sized for peak occupancy and continuous demand.'],
      ['Facility integration', 'Works with pantries, cafeterias, and central utility rooms.'],
      ['Hygiene-first design', 'Food-grade contact materials and easy-clean layouts.'],
      ['Operational visibility', 'Optional sensors and control panels for facility teams.'],
    ],
    applications: ['Corporate offices', 'Hotels & resorts', 'Schools & colleges', 'Hospitals & clinics', 'Malls & campuses'],
    related: [
      ['water-chiller-systems', 'Water Chiller Systems'],
      ['industrial-drinking-water', 'Industrial Drinking Water'],
      ['water-products', 'All Water Products'],
    ],
  },
  {
    slug: 'industrial-drinking-water',
    title: 'Industrial Drinking Water',
    category: 'Water Products',
    badge: 'Industrial Plants',
    lead: 'Robust industrial drinking water systems built for high demand, continuous operation, and project-scale deployments.',
    image: '/images/hero-ro.png',
    imageAlt: 'Industrial drinking water RO plant with control panel',
    overview: [
      'Factories, industrial campuses, and large project sites require rugged purification plants that stay online across shifts.',
      'Our industrial drinking water solutions emphasize capacity, automation, and maintainability—including PLC-HMI control where specified.',
    ],
    features: [
      ['Heavy-duty skids', 'Engineered frames for plant rooms and outdoor shelters.'],
      ['Automation ready', 'PLC-HMI options for alarms, interlocks, and status screens.'],
      ['Continuous duty', 'Designed for multi-shift workforce hydration needs.'],
      ['Project support', 'Installation, commissioning, and AMC-friendly architecture.'],
    ],
    applications: ['Manufacturing plants', 'Industrial townships', 'Construction camps', 'SEZs & parks'],
    related: [
      ['water-products', 'All Water Products'],
      ['water-infrastructure', 'Water Infrastructure'],
      ['commercial-drinking-water', 'Commercial Drinking Water'],
    ],
  },
  {
    slug: 'water-atm',
    title: 'Water ATM',
    category: 'Products',
    badge: 'JALMITRA Dispensing',
    lead: 'Smart, card and coin operated clean water dispensing stations for public, rural, and institutional access.',
    image: '/images/product-atm.avif',
    imageAlt: 'JALMITRA Water ATM unit',
    overview: [
      'JALMITRA Water ATMs bring affordable purified water to communities through automated kiosks with simple user payment and refill workflows.',
      'Deployments support CSR programmes, franchise models, schools, villages, and urban settlements needing reliable last-mile water access.',
    ],
    features: [
      ['Automated dispensing', 'Card/coin operated refill with clear user guidance.'],
      ['Purified source water', 'Paired with RO/UV treatment trains for safe output.'],
      ['Community-ready build', 'Durable outdoor cabinets for public locations.'],
      ['Franchise & CSR ready', 'Fits JALMITRA entrepreneur and adopt-a-village models.'],
    ],
    applications: ['Villages & panchayats', 'Schools & colleges', 'Urban settlements', 'Temple & transit hubs', 'CSR project sites'],
    related: [
      ['franchisee', 'Franchise Enquiry'],
      ['aav-adopt-a-village', 'Adopt a Village'],
      ['water-products', 'Water Products'],
    ],
  },
  {
    slug: 'solar-products',
    title: 'Solar Products',
    category: 'Products',
    badge: 'Clean Energy',
    lead: 'Sustainable solar-powered pumping, lighting, storage, and renewable energy setups for water and community infrastructure.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar panels and clean energy installation',
    overview: [
      'NATPL solar products reduce operating costs for water systems and facilities by pairing renewable generation with practical field deployment.',
      'From agricultural pumps to rooftop plants and street lighting, our solar range supports both standalone and hybrid configurations.',
    ],
    features: [
      ['Water-energy synergy', 'Solar options designed to power pumps and treatment assets.'],
      ['Wide application set', 'Agriculture, campuses, institutions, and public spaces.'],
      ['Storage ready', 'Battery and hybrid configurations for continuity.'],
      ['Project delivery', 'Design, supply, and commissioning support.'],
    ],
    applications: ['Farms & irrigation', 'Institutions', 'Public lighting', 'Industrial campuses', 'Off-grid communities'],
    related: [
      ['solar-water-pumps', 'Solar Water Pumps'],
      ['rooftop-solar-systems', 'Rooftop Solar'],
      ['solar-power-energy-storage', 'Energy Storage'],
    ],
  },
  {
    slug: 'solar-water-pumps',
    title: 'Solar Water Pumps',
    category: 'Solar Products',
    badge: 'Solar Pumping',
    lead: 'Solar water pumping systems for agriculture, community water supply, and remote sites.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar powered water pump installation',
    overview: [
      'Solar pumps reduce diesel dependence for irrigation and community water lifting while improving day-time reliability.',
      'We size pump sets to bore depth, discharge needs, and available solar resource for practical field performance.',
    ],
    features: [
      ['Diesel cost reduction', 'Daylight pumping without fuel logistics.'],
      ['Agriculture focused', 'Suitable for drip, sprinkler, and open-channel irrigation.'],
      ['Remote-site ready', 'Works where grid supply is weak or unavailable.'],
      ['System matching', 'Panels, controllers, and pumps selected as a package.'],
    ],
    applications: ['Farms', 'Village water supply', 'Cattle & dairy', 'Remote camps'],
    related: [
      ['solar-agriculture-solutions', 'Solar Agriculture'],
      ['solar-products', 'All Solar Products'],
    ],
  },
  {
    slug: 'rooftop-solar-systems',
    title: 'Rooftop Solar Systems',
    category: 'Solar Products',
    badge: 'Rooftop PV',
    lead: 'Rooftop solar installations that reduce energy costs for homes, businesses, and institutions.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Rooftop solar photovoltaic system',
    overview: [
      'Rooftop PV turns unused roof area into clean power for lighting, HVAC, water systems, and general facility loads.',
      'NATPL rooftop projects focus on safe mounting, generation performance, and clear ownership economics.',
    ],
    features: [
      ['Lower electricity bills', 'Offset daytime grid consumption.'],
      ['Institution ready', 'Schools, offices, hospitals, and campuses.'],
      ['Safe structural design', 'Mounting suited to roof type and wind loads.'],
      ['Monitoring options', 'Track generation and system health.'],
    ],
    applications: ['Homes', 'Offices', 'Institutions', 'Factories'],
    related: [
      ['solar-power-energy-storage', 'Energy Storage'],
      ['solar-products', 'All Solar Products'],
    ],
  },
  {
    slug: 'solar-ev-charging',
    title: 'Solar EV Charging',
    category: 'Solar Products',
    badge: 'Clean Mobility',
    lead: 'Solar-powered EV charging solutions that pair clean mobility with renewable energy.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar EV charging station concept',
    overview: [
      'Solar EV charging reduces the carbon intensity of vehicle charging and can lower operating costs for fleets and campuses.',
      'Systems can combine rooftop or canopy generation with chargers and optional storage for better availability.',
    ],
    features: [
      ['Renewable charging', 'Offset EV load with on-site solar.'],
      ['Campus & fleet fit', 'Offices, societies, and depot use cases.'],
      ['Canopy options', 'Shade structures that also generate power.'],
      ['Hybrid readiness', 'Grid + solar + storage combinations.'],
    ],
    applications: ['Corporate campuses', 'Housing societies', 'Fleet depots', 'Public facilities'],
    related: [
      ['rooftop-solar-systems', 'Rooftop Solar'],
      ['solar-power-energy-storage', 'Energy Storage'],
    ],
  },
  {
    slug: 'solar-street-outdoor-lighting',
    title: 'Solar Street & Outdoor Lighting',
    category: 'Solar Products',
    badge: 'Outdoor Lighting',
    lead: 'Reliable solar street and outdoor lighting for public spaces, campuses, and pathways.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar street and outdoor lighting',
    overview: [
      'Solar lighting improves safety and visibility in areas where trenching for grid lighting is costly or impractical.',
      'Our outdoor lighting solutions are selected for dusk-to-dawn reliability and low maintenance routines.',
    ],
    features: [
      ['No trenching needed', 'Ideal for remote pathways and perimeter roads.'],
      ['Dusk-to-dawn operation', 'Automatic lighting cycles with battery support.'],
      ['Campus & public use', 'Parks, societies, institutions, and village streets.'],
      ['Durable outdoor build', 'Weather-ready fixtures and poles.'],
    ],
    applications: ['Streets & pathways', 'Campuses', 'Parks', 'Industrial perimeters'],
    related: [
      ['solar-products', 'All Solar Products'],
      ['solar-infrastructure', 'Solar Infrastructure'],
    ],
  },
  {
    slug: 'solar-power-energy-storage',
    title: 'Solar Power & Energy Storage',
    category: 'Solar Products',
    badge: 'Storage & Backup',
    lead: 'Integrated solar power and storage systems for backup, peak shaving, and off-grid needs.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar power and battery energy storage',
    overview: [
      'Energy storage extends solar value beyond daylight hours and supports critical loads during outages.',
      'We help match battery capacity to backup priorities—water plants, lighting, ICT, and essential services.',
    ],
    features: [
      ['Backup continuity', 'Keep critical systems online during grid failure.'],
      ['Peak management', 'Reduce demand charges where applicable.'],
      ['Hybrid architecture', 'Solar, grid, and storage working together.'],
      ['Critical load focus', 'Prioritize water and facility essentials.'],
    ],
    applications: ['Water plants', 'Institutions', 'Remote sites', 'Commercial facilities'],
    related: [
      ['rooftop-solar-systems', 'Rooftop Solar'],
      ['solar-products', 'All Solar Products'],
    ],
  },
  {
    slug: 'solar-agriculture-solutions',
    title: 'Solar Agriculture Solutions',
    category: 'Solar Products',
    badge: 'Agri Solar',
    lead: 'Solar solutions tailored for farms, irrigation, cold storage, and rural agri operations.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Solar solutions for agriculture',
    overview: [
      'Agriculture needs reliable daytime energy for pumping, processing, and cold-chain support without high diesel costs.',
      'NATPL agri solar packages combine pumping, power, and practical rural deployment experience.',
    ],
    features: [
      ['Irrigation first', 'Solar pumping matched to crop water needs.'],
      ['Rural durability', 'Systems built for farm environments.'],
      ['Cold-chain support', 'Power options for storage and processing loads.'],
      ['Lower operating cost', 'Reduce fuel dependence across seasons.'],
    ],
    applications: ['Farms', 'FPOs', 'Dairy & poultry', 'Rural processing'],
    related: [
      ['solar-water-pumps', 'Solar Water Pumps'],
      ['solar-products', 'All Solar Products'],
    ],
  },
  {
    slug: 'solar-infrastructure',
    title: 'Solar Infrastructure',
    category: 'Solar Products',
    badge: 'Large-Scale Solar',
    lead: 'Large-scale solar infrastructure for campuses, utilities, and community projects.',
    image: '/images/product-solar.jpg',
    imageAlt: 'Large-scale solar infrastructure',
    overview: [
      'Infrastructure-scale solar supports institutions and community programmes that need substantial renewable generation.',
      'We approach these projects with site planning, electrical integration, and long-term serviceability in mind.',
    ],
    features: [
      ['Campus & utility scale', 'Multi-building and large site deployments.'],
      ['Integrated planning', 'Civil, electrical, and generation coordination.'],
      ['Community projects', 'Aligned with water and development programmes.'],
      ['Lifecycle support', 'Commissioning through operations guidance.'],
    ],
    applications: ['Education campuses', 'Industrial parks', 'Community programmes', 'Institutional estates'],
    related: [
      ['solar-products', 'All Solar Products'],
      ['rooftop-solar-systems', 'Rooftop Solar'],
    ],
  },
  {
    slug: 'water-service-products',
    title: 'Water Service Products',
    category: 'Products',
    badge: 'Service & Distribution',
    lead: 'Chillers, insulated jugs, and durable containers that complete clean water storage and distribution.',
    image: '/images/product-water.webp',
    imageAlt: 'Water service and distribution products',
    overview: [
      'Purification is only part of the journey—service products help keep water cool, portable, and easy to distribute.',
      'NATPL water service products support commercial pantries, community programmes, and last-mile delivery operations.',
    ],
    features: [
      ['Complete the chain', 'From plant output to user refill and serving.'],
      ['Commercial hygiene', 'Materials suited to food and beverage service.'],
      ['Community logistics', 'Containers designed for repeated transport.'],
      ['Works with ATMs', 'Supports JALMITRA and institutional distribution.'],
    ],
    applications: ['Offices & hotels', 'Community water points', 'Events & campuses', 'Franchise operations'],
    related: [
      ['water-chiller-systems', 'Water Chillers'],
      ['insulated-water-jugs', 'Insulated Jugs'],
      ['water-containers-cans', 'Containers & Cans'],
    ],
  },
  {
    slug: 'water-chiller-systems',
    title: 'Water Chiller Systems',
    category: 'Water Service Products',
    badge: 'Cooling',
    lead: 'Efficient water chiller systems for commercial and service applications.',
    image: '/images/product-water.webp',
    imageAlt: 'Commercial water chiller system',
    overview: [
      'Chillers deliver cool drinking water for workplaces, hospitality, and high-footfall facilities.',
      'Pair chillers with purified water sources for a complete refreshment and hydration setup.',
    ],
    features: [
      ['Consistent cool output', 'Comfort drinking water in warm climates.'],
      ['Commercial duty', 'Built for offices, hotels, and institutions.'],
      ['Easy service access', 'Practical maintenance for facility teams.'],
      ['Pairs with purification', 'Integrates after RO/UV treatment.'],
    ],
    applications: ['Corporate pantries', 'Hotels', 'Hospitals', 'Campuses'],
    related: [
      ['commercial-drinking-water', 'Commercial Drinking Water'],
      ['water-service-products', 'Service Products'],
    ],
  },
  {
    slug: 'insulated-water-jugs',
    title: 'Insulated Water Jugs',
    category: 'Water Service Products',
    badge: 'Storage',
    lead: 'Durable insulated water jugs designed for safe storage and temperature retention.',
    image: '/images/product-water.webp',
    imageAlt: 'Insulated water jugs',
    overview: [
      'Insulated jugs keep purified water ready for serving while helping maintain preferred temperature during use.',
      'Ideal for offices, events, field teams, and community distribution points.',
    ],
    features: [
      ['Temperature retention', 'Keeps water cooler or warmer longer.'],
      ['Portable serving', 'Easy to carry between pantry and meeting spaces.'],
      ['Daily-use durability', 'Built for repeated handling.'],
      ['Hygiene friendly', 'Smooth surfaces for routine cleaning.'],
    ],
    applications: ['Offices', 'Events', 'Field camps', 'Community centres'],
    related: [
      ['water-containers-cans', 'Containers & Cans'],
      ['water-service-products', 'Service Products'],
    ],
  },
  {
    slug: 'water-containers-cans',
    title: 'Water Containers & Cans',
    category: 'Water Service Products',
    badge: 'Distribution',
    lead: 'Practical water containers and cans for community distribution and everyday use.',
    image: '/images/product-water.webp',
    imageAlt: 'Water containers and cans',
    overview: [
      'Containers and cans enable clean water transport from ATMs and plants to households and workplaces.',
      'We focus on durable, practical formats suited to repeated community and commercial logistics.',
    ],
    features: [
      ['Transport ready', 'Handles and shapes suited to carry and refill.'],
      ['Community programmes', 'Works with Water ATM and CSR distribution.'],
      ['Durable build', 'Designed for repeated daily cycles.'],
      ['Simple to clean', 'Practical hygiene for shared use.'],
    ],
    applications: ['Water ATM users', 'Village distribution', 'Worksites', 'Emergency supply'],
    related: [
      ['water-atm', 'Water ATM'],
      ['water-service-products', 'Service Products'],
    ],
  },
  {
    slug: 'iot-products',
    title: 'IoT Products',
    category: 'Products',
    badge: 'Smart Monitoring',
    lead: 'Smart monitoring and sensor devices for real-time telemetry and automation control.',
    image: '/images/product-iot.png',
    imageAlt: 'IoT monitoring devices for water systems',
    overview: [
      'IoT products give operators live visibility into water quality, flow, and asset health across distributed sites.',
      'NATPL sensing and telemetry options support remote monitoring programmes and predictive maintenance workflows.',
    ],
    features: [
      ['Real-time telemetry', 'Track key parameters across sites.'],
      ['Water quality sensing', 'Support safer drinking water operations.'],
      ['Remote visibility', 'Reduce blind spots between site visits.'],
      ['Automation friendly', 'Integrate with control and alert workflows.'],
    ],
    applications: ['Multi-site plants', 'Water ATMs', 'Municipal programmes', 'Industrial utilities'],
    related: [
      ['iot-smart-devices', 'IoT & Smart Devices'],
      ['remote-monitoring', 'Remote Monitoring'],
      ['digital-products', 'Digital Products'],
    ],
  },
  {
    slug: 'water-infrastructure',
    title: 'Water Infrastructure',
    category: 'Products',
    badge: 'Infrastructure',
    lead: 'Municipal, pipeline, and turnkey water infrastructure engineering solutions.',
    image: '/images/product-infra.png',
    imageAlt: 'Water infrastructure engineering systems',
    overview: [
      'Infrastructure projects need coordinated engineering—from treatment and conveyance to controls and commissioning.',
      'NATPL supports turnkey and package scopes for community, institutional, and industrial water infrastructure.',
    ],
    features: [
      ['Turnkey capability', 'Design through execution support.'],
      ['Municipal & institutional', 'Aligned to public and campus water needs.'],
      ['Process engineering', 'Practical layouts for treatment and distribution.'],
      ['Long-term operability', 'Built for service, not just handover.'],
    ],
    applications: ['Municipal projects', 'Institutions', 'Industrial utilities', 'Community schemes'],
    related: [
      ['industrial-drinking-water', 'Industrial Drinking Water'],
      ['water-products', 'Water Products'],
    ],
  },
  {
    slug: 'digital-products',
    title: 'Digital Products',
    category: 'Products',
    badge: 'Digital Platforms',
    lead: 'Dashboards, billing apps, and digital platforms that streamline water operations.',
    image: '/images/product-digital.jpg',
    imageAlt: 'Digital dashboards for water operations',
    overview: [
      'Digital products help teams manage operations, billing, and performance across water assets and service programmes.',
      'From operator dashboards to customer-facing workflows, we connect field reality to usable software views.',
    ],
    features: [
      ['Operations dashboards', 'See plant and ATM status at a glance.'],
      ['Billing & workflows', 'Support service and franchise operations.'],
      ['Data-driven decisions', 'Turn telemetry into actionable insight.'],
      ['Programme ready', 'Fits CSR and multi-site deployments.'],
    ],
    applications: ['Operators', 'Franchise networks', 'CSR programmes', 'Facility managers'],
    related: [
      ['iot-products', 'IoT Products'],
      ['remote-monitoring', 'Remote Monitoring'],
      ['water-atm', 'Water ATM'],
    ],
  },
]

function pageHTML(page) {
  const features = page.features
    .map(
      ([title, text]) => `
            <article class="pr-card">
              <div class="pr-card-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
              </div>
              <h3>${title}</h3>
              <p>${text}</p>
            </article>`,
    )
    .join('')

  const applications = page.applications
    .map((item) => `<li>${item}</li>`)
    .join('')

  const related = page.related
    .map(
      ([slug, label]) =>
        `<a class="pr-related-link" href="${pathFor(slug)}">${label} →</a>`,
    )
    .join('')

  const overview = page.overview.map((p) => `<p>${p}</p>`).join('\n            ')

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${page.lead.replace(/"/g, '&quot;')}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"
      rel="stylesheet"
    />
    <title>${page.title} | Nand Advanced Technologies</title>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="site-header"></div>

    <main id="main" class="product-page">
      <section class="pr-hero">
        <div class="container pr-hero-grid">
          <div>
            <p class="cp-badge">${page.badge}</p>
            <nav class="pr-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Products</span>
              <span>/</span>
              <span>${page.title}</span>
            </nav>
            <h1>${page.title}</h1>
            <p class="pr-hero-lead">${page.lead}</p>
            <div class="pr-hero-actions">
              <a class="btn btn-green" href="${pathFor('contact')}">Request A Quote</a>
              <a class="btn btn-ghost-light" href="tel:+917303095509">Call +91 7303095509</a>
            </div>
          </div>
          <div class="pr-hero-media">
            <img src="${page.image}" alt="${page.imageAlt}" />
          </div>
        </div>
      </section>

      <section class="pr-section">
        <div class="container pr-overview">
          <div>
            <p class="cp-tag">${page.category}</p>
            <h2>Overview</h2>
            ${overview}
          </div>
          <aside class="pr-side-card">
            <h3>Ideal For</h3>
            <ul class="pr-apps">${applications}</ul>
            <a class="btn btn-navy" href="${pathFor('contact')}">Talk To Sales</a>
          </aside>
        </div>
      </section>

      <section class="pr-section pr-section-soft">
        <div class="container">
          <div class="cp-sec-head">
            <p class="cp-tag">Why Choose This</p>
            <h2>Key Capabilities</h2>
            <p>Practical features that support reliable deployment, daily operation, and long-term service.</p>
          </div>
          <div class="pr-card-grid">${features}
          </div>
        </div>
      </section>

      <section class="pr-section">
        <div class="container">
          <div class="cp-sec-head">
            <p class="cp-tag">Continue Exploring</p>
            <h2>Related Products &amp; Links</h2>
          </div>
          <div class="pr-related">${related}
          </div>
        </div>
      </section>

      <section class="pr-section pr-section-soft">
        <div class="container">
          <div class="pr-cta">
            <div>
              <h2>Need Help Selecting The Right System?</h2>
              <p>Share your capacity, location, and use case. Our team will recommend a practical NATPL configuration.</p>
            </div>
            <div class="pr-cta-actions">
              <a class="btn btn-green" href="${pathFor('contact')}">Contact Us</a>
              <a class="btn btn-ghost-light" href="${pathFor('channel-partner')}">Partner With Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <div id="site-footer"></div>
    <script type="module" src="/src/page.js"></script>
  </body>
</html>
`
}

for (const page of pages) {
  const file = join(pagesDir, `${page.slug}.html`)
  writeFileSync(file, pageHTML(page))
  console.log('wrote', page.slug)
}

console.log(`Generated ${pages.length} product pages`)
