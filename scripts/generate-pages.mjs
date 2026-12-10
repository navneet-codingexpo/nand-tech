import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const pagesDir = join(root, 'pages')

const pages = [
  // Products
  { slug: 'water-products', title: 'Water Products', category: 'Products', blurb: 'Comprehensive water purification and filtration systems engineered for commercial, domestic, and industrial use.' },
  { slug: 'domestic-drinking-water-solution', title: 'Domestic Drinking Water Solution', category: 'Products', blurb: 'Safe, reliable drinking water systems designed for homes and residential communities.' },
  { slug: 'domestic-alkaline-water-ionizers', title: 'Domestic Alkaline Water Ionizers', category: 'Products', blurb: 'Alkaline water ionizer solutions that support healthier everyday hydration at home.' },
  { slug: 'domestic-hydrogen-water', title: 'Domestic Hydrogen Water', category: 'Products', blurb: 'Hydrogen-enriched water systems for domestic use with a focus on purity and wellness.' },
  { slug: 'commercial-drinking-water', title: 'Commercial Drinking Water', category: 'Products', blurb: 'Scalable drinking water solutions for offices, institutions, and commercial facilities.' },
  { slug: 'industrial-drinking-water', title: 'Industrial Drinking Water', category: 'Products', blurb: 'Robust industrial drinking water systems built for high demand and continuous operation.' },
  { slug: 'water-atm', title: 'Water ATM', category: 'Products', blurb: 'Smart, card-operated clean water dispensing stations for public and rural access.' },
  { slug: 'solar-products', title: 'Solar Products', category: 'Products', blurb: 'Sustainable solar-powered pumping, lighting, and renewable energy setups.' },
  { slug: 'solar-water-pumps', title: 'Solar Water Pumps', category: 'Products', blurb: 'Solar water pumping systems for agriculture, community water supply, and remote sites.' },
  { slug: 'rooftop-solar-systems', title: 'Rooftop Solar Systems', category: 'Products', blurb: 'Rooftop solar installations that reduce energy costs for homes, businesses, and institutions.' },
  { slug: 'solar-ev-charging', title: 'Solar EV Charging', category: 'Products', blurb: 'Solar-powered EV charging solutions that pair clean mobility with renewable energy.' },
  { slug: 'solar-street-outdoor-lighting', title: 'Solar Street & Outdoor Lighting', category: 'Products', blurb: 'Reliable solar street and outdoor lighting for public spaces, campuses, and pathways.' },
  { slug: 'solar-power-energy-storage', title: 'Solar Power & Energy Storage', category: 'Products', blurb: 'Integrated solar power and storage systems for backup, peak shaving, and off-grid needs.' },
  { slug: 'solar-agriculture-solutions', title: 'Solar Agriculture Solutions', category: 'Products', blurb: 'Solar solutions tailored for farms, irrigation, cold storage, and rural agri operations.' },
  { slug: 'solar-infrastructure', title: 'Solar Infrastructure', category: 'Products', blurb: 'Large-scale solar infrastructure for campuses, utilities, and community projects.' },
  { slug: 'water-chiller-systems', title: 'Water Chiller Systems', category: 'Products', blurb: 'Efficient water chiller systems for commercial and service applications.' },
  { slug: 'insulated-water-jugs', title: 'Insulated Water Jugs', category: 'Products', blurb: 'Durable insulated water jugs designed for safe storage and distribution.' },
  { slug: 'water-containers-cans', title: 'Water Containers & Cans', category: 'Products', blurb: 'Practical water containers and cans for community distribution and everyday use.' },
  { slug: 'iot-products', title: 'IoT Products', category: 'Products', blurb: 'Smart monitoring and sensor devices for real-time telemetry and automation control.' },
  { slug: 'water-infrastructure', title: 'Water Infrastructure', category: 'Products', blurb: 'Municipal, pipeline, and turnkey water infrastructure engineering solutions.' },
  { slug: 'digital-products', title: 'Digital Products', category: 'Products', blurb: 'Dashboards, billing apps, and digital platforms that streamline water operations.' },

  // Solutions
  { slug: 'clean-drinking-water', title: 'Clean Drinking Water', category: 'Solutions', blurb: 'Safe, pathogen-free and mineral-balanced drinking water systems for communities and industry.' },
  { slug: 'climate-resilient-water', title: 'Climate-Resilient Water', category: 'Solutions', blurb: 'Infrastructure designed to withstand floods, droughts, and extreme weather impacts.' },
  { slug: 'smart-water-management', title: 'Smart Water Management', category: 'Solutions', blurb: 'IoT-enabled sensing and monitoring to reduce leakage and improve distribution efficiency.' },
  { slug: 'renewable-energy', title: 'Renewable Energy', category: 'Solutions', blurb: 'Solar-powered treatment plants and green energy integrations that lower operating costs.' },
  { slug: 'waste-management', title: 'Waste Management', category: 'Solutions', blurb: 'Effluent management, sludge handling, and Zero Liquid Discharge processes for compliance.' },
  { slug: 'digital-technology', title: 'Digital Technology', category: 'Solutions', blurb: 'PLC, SCADA, and AI-driven systems that improve plant reliability and predictive maintenance.' },

  // Technology
  { slug: 'iot-smart-devices', title: 'IoT & Smart Devices', category: 'Technology', blurb: 'Connected devices that capture water quality, flow, and asset health in real time.' },
  { slug: 'remote-monitoring', title: 'Remote Monitoring', category: 'Technology', blurb: 'Cloud-ready remote monitoring for multi-site water and energy assets.' },
  { slug: 'automation-control', title: 'Automation & Control', category: 'Technology', blurb: 'Automation and control systems that stabilize plant performance and reduce manual overhead.' },
  { slug: 'ai-analytics', title: 'AI & Analytics', category: 'Technology', blurb: 'Analytics and AI models that surface insights, anomalies, and optimization opportunities.' },
  { slug: 'nems', title: 'NEMS', category: 'Technology', blurb: 'Nand Energy & Management Systems for integrated monitoring and operational oversight.' },

  // Partner Solutions
  { slug: 'aav-adopt-a-village', title: 'AAV – Adopt a Village', category: 'Partner Solutions', blurb: 'CSR programs that bring solar-powered smart water purification to rural communities.' },
  { slug: 'aas-adopt-a-school', title: 'AAS – Adopt a School', category: 'Partner Solutions', blurb: 'Safe drinking water for schools to improve health outcomes and daily attendance.' },
  { slug: 'aas-adopt-a-slum', title: 'AAS – Adopt a Slum', category: 'Partner Solutions', blurb: 'Decentralized water hubs that deliver affordable clean drinking water in informal settlements.' },
  { slug: 'government-programmes', title: 'Government Programmes', category: 'Partner Solutions', blurb: 'Delivery support for state and national programmes including Jal Jeevan Mission projects.' },

  // Projects & Impact
  { slug: 'projects-impact', title: 'Projects & Impact', category: 'Projects & Impact', blurb: 'A snapshot of our real-world water, solar, and IoT deployments across India.' },
  { slug: 'our-projects', title: 'Our Projects', category: 'Projects & Impact', blurb: 'Featured project deployments spanning rural, urban, and institutional water solutions.' },
  { slug: 'project-locations', title: 'Project Locations', category: 'Projects & Impact', blurb: 'Active project footprints across regions with operational and telemetry insights.' },
  { slug: 'impact-stories', title: 'Impact Stories', category: 'Projects & Impact', blurb: 'Community stories of cleaner water, better health, and lasting local impact.' },

  // Partner Program
  { slug: 'channel-partner', title: 'Channel Partner', category: 'Partner Program', blurb: 'Partner with NATPL to expand clean water and solar solutions across your network.' },
  { slug: 'dealer', title: 'Dealer', category: 'Partner Program', blurb: 'Dealer opportunities for distributing NATPL products and service offerings.' },

  // Resources
  { slug: 'video', title: 'Video', category: 'Resources', blurb: 'Watch project films, product walkthroughs, and company highlights.' },
  { slug: 'blog', title: 'Blog', category: 'Resources', blurb: 'Insights on water technology, sustainability, and community programmes.' },
  { slug: 'brochures', title: 'Brochures', category: 'Resources', blurb: 'Download product and solution brochures for NATPL offerings.' },
  { slug: 'downloads', title: 'Downloads', category: 'Resources', blurb: 'Access datasheets, catalogues, and other downloadable resources.' },

  // Careers / company
  { slug: 'careers', title: 'Careers', category: 'Careers', blurb: 'Join a team building practical, scalable water and sustainability solutions.' },
  { slug: 'current-openings', title: 'Current Openings', category: 'Careers', blurb: 'Browse open roles across engineering, operations, sales, and project delivery.' },
  { slug: 'contact', title: 'Contact Us', category: 'Company', blurb: 'Reach the NATPL team for product enquiries, partnerships, and project discussions.' },
  { slug: 'about-us', title: 'About Us', category: 'Company', blurb: 'Learn about Nand Advanced Technologies Pvt. Ltd. and our 15+ years of impact.' },
  { slug: 'r-and-d', title: 'R&D', category: 'Company', blurb: 'Our research and development focus on practical innovation in water and clean energy.' },
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function pageHTML({ slug, title, category, blurb }) {
  const safeTitle = escapeHtml(title)
  const safeCategory = escapeHtml(category)
  const safeBlurb = escapeHtml(blurb)
  const contactExtra =
    slug === 'contact'
      ? `
          <div class="contact-layout" style="margin-top:1.5rem">
            <div class="contact-details">
              <article class="contact-info-card">
                <h3>Phone</h3>
                <p><a href="tel:+917303095509">+91 7303095509</a></p>
              </article>
              <article class="contact-info-card">
                <h3>Email</h3>
                <p><a href="mailto:info@nandtechgroup.com">info@nandtechgroup.com</a></p>
              </article>
              <article class="contact-info-card">
                <h3>Address</h3>
                <p>D-4, Gali No -19, Kunwar Singh Nagar, Nangloi, New Delhi - 110041</p>
              </article>
            </div>
            <form class="contact-form" action="#" method="post">
              <label>
                Full Name
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" placeholder="+91 XXXXXXXXXX" />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" placeholder="How can we help?" required></textarea>
              </label>
              <button class="btn btn-navy" type="submit">Send Message</button>
            </form>
          </div>`
      : `
          <a class="btn btn-navy" href="/contact">Contact Us →</a>`

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${safeBlurb}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"
      rel="stylesheet"
    />
    <title>${safeTitle} | Nand Advanced Technologies</title>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div id="site-header"></div>

    <main id="main">
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>${safeCategory}</span>
            <span>/</span>
            <span>${safeTitle}</span>
          </nav>
          <p class="pill-label">${safeCategory}</p>
          <h1>${safeTitle}</h1>
          <p class="lead">${safeBlurb}</p>
        </div>
      </section>

      <section class="page-content">
        <div class="container">
          <div class="page-panel">
            <p>
              This page is a scaffold for <strong>${safeTitle}</strong>. Detailed
              product specifications, galleries, and case studies can be added here
              next while the shared navigation and footer stay consistent across the site.
            </p>
            ${contactExtra}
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

const customPages = new Set([
  'channel-partner',
  'franchisee',
  'about-us',
  'contact',
  // Product pages generated by scripts/generate-product-pages.mjs
  'water-products',
  'domestic-drinking-water-solution',
  'domestic-alkaline-water-ionizers',
  'domestic-hydrogen-water',
  'commercial-drinking-water',
  'industrial-drinking-water',
  'water-atm',
  'solar-products',
  'solar-water-pumps',
  'rooftop-solar-systems',
  'solar-ev-charging',
  'solar-street-outdoor-lighting',
  'solar-power-energy-storage',
  'solar-agriculture-solutions',
  'solar-infrastructure',
  'water-service-products',
  'water-chiller-systems',
  'insulated-water-jugs',
  'water-containers-cans',
  'iot-products',
  'water-infrastructure',
  'digital-products',
])

mkdirSync(pagesDir, { recursive: true })

for (const page of pages) {
  if (customPages.has(page.slug)) continue
  const filePath = join(pagesDir, `${page.slug}.html`)
  writeFileSync(filePath, pageHTML(page))
}

writeFileSync(
  join(root, 'scripts', 'pages.json'),
  JSON.stringify(
    pages.map((page) => page.slug),
    null,
    2,
  ),
)

console.log(`Generated ${pages.length} pages in /pages`)
