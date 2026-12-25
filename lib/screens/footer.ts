import { settings } from '../fixtures'

const socialLinks = [
  ['Instagram', settings.instagram, '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>'],
  ['YouTube', settings.youtube, '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'],
  ['Facebook', settings.facebook, '<path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7c0-1 .4-1.8 2-1.8h2V2.1Q16 1.8 14.8 2C11 2 10 4.5 10 7v2.5H7V13h3v9Z"/>'],
]

const links = [
  ['Home', '/'], ['Company', '/about'], ['Portfolio', '/products'],
  ['Vishvanta', '/vishvanta'], ['Connect', '/contact'],
]

const offices = [
  {
    label: 'Corporate Office · India', name: 'Vishwvantara Exports Pvt Ltd',
    address: ['4-188, Upparagudem, Pedagonnuru,', 'Mudinepalli Mandalam, Eluru District,', 'Andhra Pradesh 521329, India'],
    phone: '+91 91605 55946', email: 'enquiry@vishwvantara.com',
  },
  {
    label: 'Regional Office · GCC', name: 'Vishvanta Agri Foods LLC',
    address: ['Flat No. 304, Al Nahda,', 'Dubai,', 'United Arab Emirates'],
    phone: '+971 55 597 9546', email: 'enquiry@vishvanta.com',
  },
]

const icon = (path: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`
const phoneIcon = icon('<path d="M3 3h5l2 6-3 2q2 4 6 6l2-3 6 2v5Q4 23 3 3Z"/>')
const emailIcon = icon('<path d="M2 5h20v14H2ZM2 5l10 8 10-8"/>')
const arrowIcon = icon('<path d="M12 20V4m-6 6 6-6 6 6"/>')

export const footerStylesheetHref = '/screens/footer.css?v=full-width-wordmark'
export const footerStylesheet = `<link rel="stylesheet" href="${footerStylesheetHref}">`

export const enquiryMarquee = `<div class="enquiry-wordmark" aria-hidden="true">
  <div class="enquiry-wordmark-track"><span>Vishwvantara Exports</span><span>Vishwvantara Exports</span></div>
</div>`

export function sharedFooter() {
  return `<footer class="shared-footer">
    <div class="shared-footer-inner">
      <div class="shared-footer-columns">
        <div class="shared-footer-brand">
          <a href="/" class="shared-footer-wordmark" aria-label="Vishwvantara home">
            <img src="/screens/emblem.png" alt="" width="108" height="108" loading="lazy">
            <span>Vishwvantara</span><small>Exports Pvt Ltd</small>
          </a>
          <div class="shared-footer-social">${socialLinks.map(([label, url, path]) =>
            `<a href="${url}" aria-label="${label}" target="_blank" rel="noopener noreferrer">${icon(path)}</a>`).join('')}</div>
        </div>
        <nav class="shared-footer-links" aria-label="Quick Links">
          <h2>Quick Links</h2>
          ${links.map(([label, url]) => `<a href="${url}">${label}</a>`).join('')}
        </nav>
        ${offices.map(({ label, name, address, phone, email }) => `<div class="shared-footer-office">
          <h2>${label}</h2>
          <address><strong>${name}</strong><span>${address.join('<br>')}</span></address>
          <a href="tel:${phone.replace(/[^+\d]/g, '')}">${phoneIcon}<bdi>${phone}</bdi></a>
          <a href="mailto:${email}">${emailIcon}<bdi>${email}</bdi></a>
        </div>`).join('')}
      </div>
      <p class="shared-footer-statement">Vishwvantara connects cultures through purity, ensuring every grain of rice, every drop of ghee, and every spice reflects India’s heritage and our farmers’ trust.</p>
      <div class="shared-footer-base">
        <p>© 2026 Vishwvantara Exports - All Rights Reserved.</p>
        <a class="shared-footer-top" href="#">Back to top <span>${arrowIcon}</span></a>
      </div>
    </div>
  </footer>`
}
