// EDIT BUSINESS DETAILS AND PRODUCT INFORMATION HERE.
// Prices and warranty below are transcribed from the supplied Gensun price list.
// Do not add battery capacity or vehicle-fitment claims until verified.

export const business = {
  name: 'Gensun Battery Manufacturing Company',
  tagline: 'Powering Every Journey',
  phoneNumbers: ['9823464255', '7498445853'],
  address: 'Ambai Mata Mandir Road, Dhayari, Pune 411041',
  mapsUrl: 'https://maps.app.goo.gl/7868YdxtyeA6GmEf8',
  established: '19 February 2026',
  about: 'Established on 19 February 2026, Gensun Battery is a battery manufacturing company focused on delivering dependable power solutions. We manufacture a wide range of batteries, with specialisation in inverter batteries and tubular batteries. Our aim is to provide quality products and reliable backup solutions for different customer requirements.'
}

export const products = [
  { id: '65', model: '65', price: 3800, warranty: '36 Months', image: '/images/batteries/model-65.jpg.svg', description: 'Gensun automotive battery, Model 65.' },
  { id: '80', model: '80', price: 4600, warranty: '36 Months', image: '/images/batteries/model-80.jpg.svg', description: 'Gensun automotive battery, Model 80.' },
  { id: '88', model: '88', price: 5350, warranty: '36 Months', image: '/images/batteries/model-88.jpg.svg', description: 'Gensun automotive battery, Model 88.' },
  { id: '100', model: '100', price: 5750, warranty: '36 Months', image: '/images/batteries/model-100.jpg.svg', description: 'Gensun automotive battery, Model 100.' },
  { id: '135', model: '135 (19P)', price: 7200, warranty: '36 Months', image: '/images/batteries/model-135.jpg.svg', description: 'Gensun automotive battery, Model 135 (19P).' },
  { id: '150', model: '150 (21P)', price: 8150, warranty: '36 Months', image: '/images/batteries/model-150.jpg.svg', description: 'Gensun automotive battery, Model 150 (21P).' },
  { id: '180', model: '180 (25P)', price: 10650, warranty: '36 Months', image: '/images/batteries/model-180.jpg.svg', description: 'Gensun automotive battery, Model 180 (25P).' }
]

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)

export function whatsappUrl(phone, product) {
  const message = product
    ? `Hello Sir, I am currently viewing Gensun Battery Model ${product.model}. The listed price is ${formatPrice(product.price)} with ${product.warranty} warranty. Could you please confirm the current best price and guide me about whether this battery is suitable for my vehicle and its fitting requirements?`
    : 'Hello Sir, I would like to enquire about Gensun Battery products. Please share the details and guide me.'
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`
}
