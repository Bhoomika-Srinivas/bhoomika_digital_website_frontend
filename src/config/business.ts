// ── Business details ──────────────────────────────────────────────────────────
// Single source of truth for every phone number, email and location shown on
// the site. Change a value here and it updates on every page.

export const BUSINESS = {
  name: 'Bhoomika Digital',
  whatsappNumber: '919731624441', // country code + number, digits only
  phoneDisplay: '+91 97316 24441',
  email: 'bhoomikadigital@gmail.com',
  city: 'Davanagere',
  region: 'Karnataka',
  hours: { weekdays: 'Mon – Sat: 9am – 7pm', sunday: 'Sunday: Closed' },
  // About page "message from our founder". Until these are filled in, the page
  // shows an empty photo frame and a "coming soon" line.
  // Add the photo to /public and put its path in founderPhoto, e.g. '/founder.jpg'.
  // Put the message in founderMessage, one string per paragraph; the first one shows larger.
  founderName: 'D C Srinivas',
  founderTitle: 'Managing Director',
  founderPhoto: '/founder/dc-srinivas.webp',
  founderMessage: [] as string[],
  // Map pin used on the Contact page
  mapEmbedUrl: 'https://maps.google.com/maps?q=14.4786507,75.8880224&z=17&output=embed',
} as const;

export const PHONE_HREF = `tel:+${BUSINESS.whatsappNumber}`;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${BUSINESS.email}${query ? `?${query}` : ''}`;
}
