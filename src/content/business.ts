const phone = '+52 999 995 1185';
const phoneDigits = phone.replace(/\D/g, '');
const name = 'Oralma Clínica Dental';
const city = 'Mérida';
const region = 'Yucatán';
const mapAddress = `${name}, Calle 1-H 152, Colonia México, ${city}, ${region}, México`;
const googleMapQuery = new URLSearchParams({ api: '1', query: mapAddress });

export const business = {
  name,
  doctor: 'Pamela Noris Gil',
  phone,
  phoneHref: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}`,
  googleMaps: `https://www.google.com/maps/search/?${googleMapQuery}`,
  appleMaps: `https://maps.apple.com/?${new URLSearchParams({ q: mapAddress })}`,
  street: 'Calle 1-H #152 x 12 y 14-A',
  neighborhood: 'Col. México',
  city,
  region,
  country: 'MX',
};
