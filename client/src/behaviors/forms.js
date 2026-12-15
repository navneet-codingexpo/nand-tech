import { fieldsFromForm, saveThenWhatsApp, showFormError } from '../lib/enquiries.js'

function addLine(lines, label, value) {
  const text = String(value ?? '').trim()
  if (text) lines.push(`${label}: ${text}`)
}

function listOf(data, name) {
  return data
    .getAll(name)
    .map((value) => String(value).trim())
    .filter(Boolean)
}

function checkedValue(form, name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value?.trim() || ''
}

async function finish(form, type, fields, lines) {
  try {
    await saveThenWhatsApp(form, type, fields, lines)
  } catch (error) {
    showFormError(form, error.message)
  }
}

function bindContact(root) {
  const form = root.querySelector('.ct-form')
  if (!form) return
  const topicSelect = root.querySelector('#contact-topic')
  root.querySelectorAll('.ct-topic').forEach((item) => {
    item.addEventListener('click', () => {
      const topic = item.getAttribute('data-topic')
      if (topicSelect && topic) topicSelect.value = topic
    })
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const topicLabel = topicSelect?.selectedOptions?.[0]?.textContent?.trim() || ''
    const lines = [
      'Hello NATPL, I would like to enquire.',
      '',
      `Name: ${data.get('name') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Email: ${data.get('email') || ''}`,
    ]
    const organisation = String(data.get('organisation') || '').trim()
    if (organisation) lines.push(`Organisation: ${organisation}`)
    if (topicLabel) lines.push(`Enquiry Type: ${topicLabel}`)
    lines.push('', `Message: ${data.get('message') || ''}`)
    finish(form, 'contact', fieldsFromForm(form), lines)
  })
}

function bindHomeContact(root) {
  const form = root.querySelector('.contact-form')
  if (!form) return
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const lines = [
      'Hello NATPL, I would like to enquire.',
      '',
      `Name: ${data.get('name') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      '',
      `Message: ${data.get('message') || ''}`,
    ]
    finish(form, 'homepage', fieldsFromForm(form), lines)
  })
}

function bindFranchise(root) {
  const form = root.querySelector('.fr-form')
  if (!form) return
  const choice = (name) => {
    const input = form.querySelector(`input[name="${name}"]:checked`)
    if (!input) return ''
    const label = input.closest('label')
    if (!label) return input.value
    return label.textContent.replace(/\s+/g, ' ').trim()
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const lines = ['Hello NATPL, I would like to apply for a JALMITRA franchise.', '', 'Personal & Contact Details']
    addLine(lines, 'Full Name', data.get('full_name'))
    addLine(lines, 'Mobile Number', data.get('mobile'))
    addLine(lines, 'Alternate Mobile Number', data.get('alt_mobile'))
    addLine(lines, 'Email Address', data.get('email'))
    lines.push('', 'Proposed Business Location')
    addLine(lines, 'Village / Locality', data.get('village'))
    addLine(lines, 'City / Town', data.get('city'))
    addLine(lines, 'District', data.get('district'))
    addLine(lines, 'State', data.get('state'))
    addLine(lines, 'PIN Code', data.get('pincode'))
    lines.push('', 'Infrastructure Availability')
    addLine(lines, 'Suitable location for a JALMITRA Kendra', choice('location_status'))
    addLine(lines, 'Space for equipment and infrastructure', choice('equipment_space'))
    addLine(lines, 'Raw water source', choice('water_source'))
    addLine(lines, 'Electricity connection', choice('electricity'))
    addLine(lines, 'Accessible to local customers', choice('accessible'))
    lines.push('', 'Investment & Business Readiness')
    addLine(lines, 'Investment budget', choice('budget'))
    addLine(lines, 'How the investment will be arranged', choice('investment_source'))
    addLine(lines, 'When you would like to start', choice('start_timeline'))
    addLine(lines, 'Business or entrepreneurial experience', choice('experience'))
    lines.push('', 'Business Interest')
    addLine(lines, 'Opportunity of interest', choice('interest'))
    addLine(lines, 'Estimated local demand', choice('demand'))
    addLine(lines, 'Additional information', data.get('additional_info'))
    lines.push(
      '',
      'Consent: I confirm the information is accurate and agree to be contacted by NAND ADVANCED TECHNOLOGIES PVT LTD.',
    )
    finish(form, 'franchisee', fieldsFromForm(form), lines)
  })
}

const CAPABILITY_OPTIONS = {
  'Authorized Distributor': ['Sales team', 'Dealer network', 'Warehouse'],
  'Retail Dealer Partner': ['Showroom', 'Sales team'],
  'OEM / B2B Supply Partner': ['Sales team', 'Warehouse', 'Technical team'],
  'Authorized Service Provider': ['Service team', 'Spare-parts stock'],
  'Corporate Project Partner': ['Project team', 'Sales team'],
  'Referral & Sales Associate': ['Sales team'],
}

function bindChannelPartner(root) {
  const form = root.querySelector('.cp-enquiry')
  if (!form) return
  const capField = root.querySelector('#cp-capability')
  const capOptions = root.querySelector('#cp-capability-options')
  const capHint = root.querySelector('#cp-capability-hint')
  const productGroup = root.querySelector('#cp-products')
  const productError = root.querySelector('#cp-products-error')

  const selectedValues = (name) =>
    [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value.trim()).filter(Boolean)

  const renderCapabilities = (model) => {
    const options = CAPABILITY_OPTIONS[model] || []
    capOptions.replaceChildren()
    if (!options.length) {
      capField.hidden = true
      capHint.textContent = ''
      return
    }
    options.forEach((option) => {
      const label = document.createElement('label')
      label.className = 'cp-enquiry-option'
      const input = document.createElement('input')
      input.type = 'checkbox'
      input.name = 'capabilities'
      input.value = option
      const text = document.createElement('span')
      text.textContent = option
      label.append(input, text)
      capOptions.append(label)
    })
    capHint.textContent = `Optional capabilities for the ${model} model. Select any that apply.`
    capField.hidden = false
  }

  const selectedModel = form.querySelector('input[name="partnership_model"]:checked')
  if (selectedModel) renderCapabilities(selectedModel.value)

  form.addEventListener('change', (event) => {
    const target = event.target
    if (!(target instanceof HTMLInputElement)) return
    if (target.name === 'partnership_model' && target.checked) renderCapabilities(target.value)
    if (target.name === 'products' && target.checked) {
      productError.hidden = true
      productGroup.removeAttribute('aria-invalid')
    }
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.reportValidity()) return
    const products = selectedValues('products')
    const consent = form.querySelector('input[name="consent"]')
    if (!products.length) {
      productError.hidden = false
      productGroup.setAttribute('aria-invalid', 'true')
      productGroup.focus()
      return
    }
    productError.hidden = true
    productGroup.removeAttribute('aria-invalid')
    if (!consent?.checked) {
      consent?.focus()
      consent?.reportValidity()
      return
    }
    const data = new FormData(form)
    const lines = ['Hello NATPL, I would like to enquire about a channel partnership.', '']
    addLine(lines, 'Full name', data.get('full_name'))
    addLine(lines, 'Business or company name', data.get('company'))
    addLine(lines, 'Mobile number', data.get('mobile'))
    addLine(lines, 'Email address', data.get('email'))
    addLine(lines, 'City', data.get('city'))
    addLine(lines, 'State', data.get('state'))
    addLine(lines, 'PIN code', data.get('pin'))
    addLine(lines, 'Partnership model', data.get('partnership_model'))
    addLine(lines, 'City, district, or region to cover', data.get('coverage'))
    lines.push(`Products or solutions of interest: ${products.join(', ')}`)
    addLine(lines, 'What the business currently sells or provides', data.get('current_business'))
    addLine(lines, 'Years the business has been operating', data.get('years'))
    const customers = selectedValues('customers')
    if (customers.length) lines.push(`Customers mainly served: ${customers.join(', ')}`)
    const capabilities = selectedValues('capabilities')
    if (capabilities.length) lines.push(`Existing capability: ${capabilities.join(', ')}`)
    addLine(
      lines,
      'Previously worked with water purification, water ATMs, solar, IoT, or infrastructure products',
      data.get('prior_experience'),
    )
    addLine(lines, 'Expected sales or project opportunities in the proposed region', data.get('opportunities'))
    const support = selectedValues('support')
    if (support.length) lines.push(`Support needed from Nand Tech: ${support.join(', ')}`)
    addLine(lines, 'Anything else about the partnership proposal', data.get('additional'))
    lines.push('', 'Consent: I agree to be contacted by Nand Advanced Technologies about my channel partner inquiry.')
    finish(form, 'channel-partner', fieldsFromForm(form), lines)
  })
}

function bindDealer(root) {
  const form = root.querySelector('.dl-form')
  if (!form) return
  const alertEl = root.querySelector('#dl-form-alert')

  const setError = (control, errorId, message) => {
    const errorEl = root.querySelector(`#${errorId}`)
    if (errorEl) {
      errorEl.textContent = message
      errorEl.hidden = !message
    }
    if (control) control.setAttribute('aria-invalid', message ? 'true' : 'false')
  }

  const focusTarget = (control) => {
    if (!control) return null
    if (control.matches?.('input, textarea, select, button')) return control
    return control.querySelector?.('input, textarea, select') || control
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const fullName = String(data.get('full_name') ?? '').trim()
    const businessName = String(data.get('business_name') ?? '').trim()
    const mobile = String(data.get('mobile') ?? '').trim()
    const mobileDigits = mobile.replace(/\D/g, '')
    const email = String(data.get('email') ?? '').trim()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const address = String(data.get('address') ?? '').trim()
    const city = String(data.get('city') ?? '').trim()
    const state = String(data.get('state') ?? '').trim()
    const pincode = String(data.get('pincode') ?? '').trim()
    const territory = String(data.get('territory') ?? '').trim()
    const products = listOf(data, 'products')
    const businessType = checkedValue(form, 'business_type')
    const years = String(data.get('years') ?? '').trim()
    const yearsOk = years === '' || (/^\d{1,3}$/.test(years) && Number(years) <= 100)
    const brands = String(data.get('brands') ?? '').trim()
    const customers = listOf(data, 'customers')
    const facilities = listOf(data, 'facilities')
    const previousWater = checkedValue(form, 'previous_water')
    const start = String(data.get('start') ?? '').trim()
    const why = String(data.get('why') ?? '').trim()
    const consent = Boolean(form.querySelector('input[name="consent"]')?.checked)

    let firstInvalid = null
    const flag = (control, errorId, message) => {
      setError(control, errorId, message)
      if (message && !firstInvalid) firstInvalid = focusTarget(control)
    }

    flag(form.elements.namedItem('full_name'), 'dl-full-name-error', fullName ? '' : 'Enter your full name.')
    flag(form.elements.namedItem('business_name'), 'dl-business-name-error', businessName ? '' : 'Enter your business name.')
    flag(
      form.elements.namedItem('mobile'),
      'dl-mobile-error',
      !mobile
        ? 'Enter a mobile or WhatsApp number.'
        : mobileDigits.length >= 10 && mobileDigits.length <= 15
          ? ''
          : 'Enter a valid mobile or WhatsApp number with at least 10 digits.',
    )
    flag(
      form.elements.namedItem('email'),
      'dl-email-error',
      !email ? 'Enter your business email address.' : emailOk ? '' : 'Enter a valid email address, such as name@company.com.',
    )
    flag(form.elements.namedItem('address'), 'dl-address-error', address ? '' : 'Enter the full business address.')
    flag(form.elements.namedItem('city'), 'dl-city-error', city ? '' : 'Enter the city.')
    flag(form.elements.namedItem('state'), 'dl-state-error', state ? '' : 'Enter the state.')
    flag(form.elements.namedItem('pincode'), 'dl-pincode-error', /^\d{6}$/.test(pincode) ? '' : 'Enter a 6-digit PIN code.')
    flag(form.elements.namedItem('territory'), 'dl-territory-error', territory ? '' : 'Enter the city, district, or territory you want to serve.')
    flag(root.querySelector('#dl-products-group'), 'dl-products-error', products.length ? '' : 'Select at least one product category.')
    flag(root.querySelector('#dl-business-type-group'), 'dl-business-type-error', businessType ? '' : 'Select the type of business you currently operate.')
    flag(form.elements.namedItem('years'), 'dl-years-error', yearsOk ? '' : 'Enter a whole number from 0 to 100, or leave this blank.')
    flag(form.elements.namedItem('why'), 'dl-why-error', why ? '' : 'Tell us briefly why you want to become a Nand Tech dealer.')
    flag(form.elements.namedItem('consent'), 'dl-consent-error', consent ? '' : 'Please agree to be contacted about your dealer registration.')

    if (firstInvalid) {
      if (alertEl) {
        alertEl.textContent = 'Please complete the required fields highlighted below. Nothing has been sent.'
        alertEl.hidden = false
      }
      firstInvalid.focus()
      return
    }
    if (alertEl) {
      alertEl.textContent = ''
      alertEl.hidden = true
    }

    const lines = ['Hello Nand Tech, I would like to apply for a dealership.', '']
    addLine(lines, 'Full name', fullName)
    addLine(lines, 'Business name', businessName)
    addLine(lines, 'Mobile or WhatsApp', mobile)
    addLine(lines, 'Business email', email)
    lines.push('', 'Business location')
    addLine(lines, 'Address', address)
    addLine(lines, 'City', city)
    addLine(lines, 'State', state)
    addLine(lines, 'PIN code', pincode)
    lines.push('')
    addLine(lines, 'City, district, or territory', territory)
    addLine(lines, 'Products', products.join(', '))
    addLine(lines, 'Type of business', businessType)
    addLine(lines, 'Years in business', years)
    addLine(lines, 'Products or brands currently sold', brands)
    addLine(lines, 'Main customers', customers.join(', '))
    addLine(lines, 'Showroom, warehouse, sales team, or installation and service team', facilities.join(', '))
    addLine(lines, 'Previously sold or serviced water purification or related products', previousWater)
    addLine(lines, 'When you would like to start', start)
    lines.push('', 'Why you want to become a Nand Tech dealer:', why)
    lines.push('', 'Consent: I agree to be contacted by Nand Advanced Technologies about my dealer registration.')
    finish(form, 'dealer', fieldsFromForm(form), lines)
  })
}

export function bindForms(root) {
  bindContact(root)
  bindHomeContact(root)
  bindFranchise(root)
  bindChannelPartner(root)
  bindDealer(root)
}
