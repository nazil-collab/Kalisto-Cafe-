import sandwich from '../assets/images/signature-sandwich.jpg'
import shake from '../assets/images/signature-shake.jpg'
import combo from '../assets/images/signature-combo.jpg'

export const site = {
  name: 'Kalisto Cafe',
  since: 2021,
  phoneDisplay: '+91 77364 94686',
  phoneHref: 'tel:+917736494686',
  instagram: 'kalisto.cafe',
  instagramHref: 'https://www.instagram.com/kalisto.cafe/',
  address: 'Pottakuzhi Road, Kaloor',
  city: 'Kochi, Kerala',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Kalisto+Cafe+Pottakuzhi+Road+Kaloor+Kochi',
  reviewsHref: 'https://www.google.com/maps/search/?api=1&query=Kalisto+Cafe+Kaloor+Kochi',
  menuPdf: './kalisto-cafe-menu.pdf',
  rating: 4.3,
}

export const signatureItems = [
  {
    name: 'Fried Chicken Sandwich',
    detail: 'Crunchy fried chicken, creamy sauce and fresh greens, toasted golden.',
    image: sandwich,
    alt: 'Toasted fried chicken sandwich cut in half, filled with chicken, greens and sauce',
  },
  {
    name: 'Batura Shake',
    detail: 'A wholesome blend of avocado, tender coconut and dates. No sugar added.',
    tag: 'New',
    image: shake,
    alt: 'Tall glass of Batura shake with avocado, dates and tender coconut',
  },
  {
    name: 'Fried Chicken Combo',
    detail: 'Four pieces of crisp, juicy fried chicken with a bun and a fresh lime.',
    image: combo,
    alt: 'Four pieces of fried chicken with a bun and a glass of fresh lime',
  },
]
