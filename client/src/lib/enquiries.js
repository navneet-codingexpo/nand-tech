const WHATSAPP_NUMBER = '917303095509'

export function whatsappUrl(lines) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function fieldsFromForm(form) {
  const data = new FormData(form)
  const fields = {}
  for (const [key, value] of data.entries()) {
    const text = String(value)
    if (fields[key] === undefined) fields[key] = text
    else if (Array.isArray(fields[key])) fields[key].push(text)
    else fields[key] = [fields[key], text]
  }
  return fields
}

export function showFormError(form, message) {
  let note = form.querySelector('[data-save-error]')
  if (!message) {
    note?.remove()
    return
  }
  if (!note) {
    note = document.createElement('p')
    note.dataset.saveError = 'true'
    note.setAttribute('role', 'alert')
    note.style.color = '#9b1c1c'
    note.style.marginTop = '12px'
    form.append(note)
  }
  note.textContent = message
}

export async function saveThenWhatsApp(form, type, fields, lines) {
  showFormError(form, '')
  const response = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, page: window.location.pathname, fields }),
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message || 'The enquiry could not be saved.')
  }
  window.location.assign(whatsappUrl(lines))
}

export async function applyCloudinaryImages() {
  try {
    const response = await fetch('/api/media')
    if (!response.ok) return
    const data = await response.json()
    const images = data.images || {}
    document.querySelectorAll('img[src^="/images/"]').forEach((img) => {
      const next = images[img.getAttribute('src')]
      if (next) img.src = next
    })
  } catch {
    // Local /images files remain in place until Cloudinary is configured.
  }
}
