import { pathFor, slugFromPath } from './routes.js'

const p = (slug) => pathFor(slug)

export function getHeaderHTML(activePath = '/') {
  const slug = slugFromPath(activePath)
  const homeActive = activePath === '/' || activePath.endsWith('/index.html') ? 'active' : ''
  const aboutActive = slug === 'about-us' ? 'active' : ''

  return `
    <div class="topbar">
      <div class="container topbar-inner">
        <a class="logo" href="/" aria-label="Nand Advanced Technologies home">
          <img src="/images/logo.jpeg" alt="Nand Advanced Technologies Pvt. Ltd." />
        </a>
        <div class="social" aria-label="Social links">
          <a href="#" aria-label="Facebook" class="social-btn facebook" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
            </svg>
          </a>
          <a href="#" aria-label="Facebook" class="social-btn facebook" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
            </svg>
          </a>
          <a href="#" aria-label="X" class="social-btn x" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
            </svg>
          </a>
          <a href="#" aria-label="YouTube" class="social-btn youtube" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path>
            </svg>
          </a>
        </div>
        <button
          class="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="site-nav"
          aria-label="Open menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <nav id="site-nav" class="navbar" aria-label="Primary">
      <div class="container">
        <ul class="nav-list">
          <li><a class="${homeActive}" href="/">Home</a></li>
          <li><a class="${aboutActive}" href="${p('about-us')}">About Us</a></li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Products</button>
            <ul class="submenu">
              <li class="has-submenu">
                <a href="${p('water-products')}">Water Products</a>
                <ul class="submenu">
                  <li class="has-submenu">
                    <a href="${p('domestic-drinking-water-solution')}">Domestic Drinking Water Solution</a>
                    <ul class="submenu">
                      <li><a href="${p('domestic-alkaline-water-ionizers')}">Domestic Alkaline Water Ionizers</a></li>
                      <li><a href="${p('domestic-hydrogen-water')}">Domestic Hydrogen Water</a></li>
                    </ul>
                  </li>
                  <li><a href="${p('commercial-drinking-water')}">Commercial Drinking Water</a></li>
                  <li><a href="${p('industrial-drinking-water')}">Industrial Drinking Water</a></li>
                </ul>
              </li>
              <li><a href="${p('water-atm')}">Water ATM</a></li>
              <li class="has-submenu">
                <a href="${p('solar-products')}">Solar Products</a>
                <ul class="submenu">
                  <li><a href="${p('solar-water-pumps')}">Solar Water Pumps</a></li>
                  <li><a href="${p('rooftop-solar-systems')}">Rooftop Solar Systems</a></li>
                  <li><a href="${p('solar-ev-charging')}">Solar EV Charging</a></li>
                  <li><a href="${p('solar-street-outdoor-lighting')}">Solar Street &amp; Outdoor Lighting</a></li>
                  <li><a href="${p('solar-power-energy-storage')}">Solar Power &amp; Energy Storage</a></li>
                  <li><a href="${p('solar-agriculture-solutions')}">Solar Agriculture Solutions</a></li>
                  <li><a href="${p('solar-infrastructure')}">Solar Infrastructure</a></li>
                </ul>
              </li>
              <li class="has-submenu">
                <a href="#">Water Service Products</a>
                <ul class="submenu">
                  <li><a href="${p('water-chiller-systems')}">Water Chiller Systems</a></li>
                  <li><a href="${p('insulated-water-jugs')}">Insulated Water Jugs</a></li>
                  <li><a href="${p('water-containers-cans')}">Water Containers &amp; Cans</a></li>
                </ul>
              </li>
            </ul>
          </li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Solutions</button>
            <ul class="submenu">
              <li><a href="${p('clean-drinking-water')}">Clean Drinking Water</a></li>
              <li><a href="${p('climate-resilient-water')}">Climate-Resilient Water</a></li>
              <li><a href="${p('smart-water-management')}">Smart Water Management</a></li>
              <li><a href="${p('renewable-energy')}">Renewable Energy</a></li>
              <li><a href="${p('waste-management')}">Waste Management</a></li>
              <li><a href="${p('digital-technology')}">Digital Technology</a></li>
            </ul>
          </li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Technology</button>
            <ul class="submenu">
              <li><a href="${p('iot-smart-devices')}">IoT &amp; Smart Devices</a></li>
              <li><a href="${p('remote-monitoring')}">Remote Monitoring</a></li>
              <li><a href="${p('automation-control')}">Automation &amp; Control</a></li>
              <li><a href="${p('ai-analytics')}">AI &amp; Analytics</a></li>
              <li><a href="${p('nems')}">NEMS</a></li>
            </ul>
          </li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Partner Solutions</button>
            <ul class="submenu">
              <li><a href="${p('aav-adopt-a-village')}">AAV – Adopt a Village</a></li>
              <li><a href="${p('aas-adopt-a-school')}">AAS – Adopt a School</a></li>
              <li><a href="${p('aas-adopt-a-slum')}">AAS – Adopt a Slum</a></li>
              <li><a href="${p('government-programmes')}">Government Programmes</a></li>
            </ul>
          </li>
          <li><a href="${p('projects-impact')}">Projects &amp; Impact</a></li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Partner Program</button>
            <ul class="submenu">
              <li><a href="${p('channel-partner')}">Channel Partner</a></li>
              <li><a href="${p('dealer')}">Dealer</a></li>
              <li><a href="${p('franchisee')}">Franchisee</a></li>
            </ul>
          </li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Resources</button>
            <ul class="submenu">
              <li><a href="${p('video')}">Video</a></li>
              <li><a href="${p('blog')}">Blog</a></li>
              <li><a href="${p('brochures')}">Brochures</a></li>
              <li><a href="${p('downloads')}">Downloads</a></li>
            </ul>
          </li>
          <li class="has-submenu">
            <button type="button" aria-expanded="false" aria-haspopup="true">Careers</button>
            <ul class="submenu">
              <li><a href="${p('current-openings')}">Current Openings</a></li>
              <li><a href="${p('contact')}">Apply Now</a></li>
            </ul>
          </li>
          <li><a href="${p('contact')}">Contact Us</a></li>
        </ul>
      </div>
    </nav>
  `
}

export function getFooterHTML() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <img src="/images/logo-footer.png" alt="Nand Advanced Technologies Pvt. Ltd." />
          <p>
            Have questions about our advanced water treatment systems or industrial
            engineering solutions? Reach out to our team today. We are here to help
            you innovate, integrate, and transform your industrial processes.
          </p>
        </div>
        <div>
          <h3>Quick links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="${p('about-us')}">About Us</a></li>
            <li><a href="${p('r-and-d')}">R&amp;D</a></li>
            <li><a href="${p('careers')}">Careers</a></li>
            <li><a href="${p('contact')}">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3>Products</h3>
          <ul>
            <li><a href="${p('water-products')}">Water Products</a></li>
            <li><a href="${p('water-atm')}">Water ATM</a></li>
            <li><a href="${p('iot-products')}">IoT Products</a></li>
            <li><a href="${p('water-infrastructure')}">Water Infrastructure</a></li>
            <li><a href="${p('solar-products')}">Solar Products</a></li>
            <li><a href="${p('digital-products')}">Digital Products</a></li>
          </ul>
        </div>
        <div>
          <h3>Solutions</h3>
          <ul>
            <li><a href="${p('clean-drinking-water')}">Clean Drinking Water</a></li>
            <li><a href="${p('smart-water-management')}">Smart Water Management</a></li>
            <li><a href="${p('climate-resilient-water')}">Climate-Resilient Water</a></li>
            <li><a href="${p('renewable-energy')}">Renewable Energy</a></li>
            <li><a href="${p('waste-management')}">Waste Management</a></li>
            <li><a href="${p('digital-technology')}">Digital Technology</a></li>
          </ul>
        </div>
        <div>
          <h3>Get in Touch</h3>
          <ul class="contact-list">
            <li class="contact-phone"><span aria-hidden="true">📞</span> <a href="tel:+917303095509">+91 7303095509</a></li>
            <li><span aria-hidden="true">✉</span> <a href="mailto:info@nandtechgroup.com">info@nandtechgroup.com</a></li>
            <li>
              <span aria-hidden="true">📍</span>
              D-4, Gali No -19, Kunwar Singh Nagar, Nangloi, New Delhi - 110041
            </li>
          </ul>
        </div>
      </div>
    </footer>
  `
}

export function mountLayout() {
  const path = window.location.pathname
  const header = document.querySelector('#site-header')
  const footer = document.querySelector('#site-footer')
  if (header) header.innerHTML = getHeaderHTML(path)
  if (footer) footer.innerHTML = getFooterHTML()
}
