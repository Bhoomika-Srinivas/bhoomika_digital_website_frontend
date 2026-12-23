/** Business details shown across the site. Change them here only. */
export const SITE = {
  name: 'Bhoomika Digital',
  /** Digits only, with country code. Used for WhatsApp and tel: links. */
  whatsapp: '919972077888',
  phones: [
    { label: '+91 99720 77888', tel: '+919972077888' },
    { label: '+91 97316 24441', tel: '+919731624441' },
  ],
  /** Leave as null until the mailbox is confirmed to receive mail. Email links stay hidden while null. */
  email: null as string | null,
  hours: 'Monday to Saturday, 9am to 7pm',
  mapEmbed: 'https://maps.google.com/maps?q=14.4786507,75.8880224&z=17&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=14.4786507,75.8880224',
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
