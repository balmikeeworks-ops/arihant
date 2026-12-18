// Edit business details here — every section reads from this file.
export const BUSINESS = {
  name: 'Arihant Taxi Service',
  phone: '+917814715146',
  phoneDisplay: '+91 78147 15146',
  whatsapp: '917814715146',
  email: 'infoarihanttaxiservice@gmail.com',
  site: 'https://arihanttaxiservice.com',
  city: 'Chandigarh',
  serviceArea: 'Chandigarh, Mohali, Panchkula & Zirakpur',
};

// Paste your Google Apps Script Web App URL in .env as VITE_SHEET_URL
export const SHEET_URL = (import.meta.env || {}).VITE_SHEET_URL || '';

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;

export const ROUTES = [
  { to: 'Shimla', km: 115, hrs: '3–4 hrs', via: 'Kalka, Solan' },
  { to: 'Kasauli', km: 60, hrs: '1.5–2 hrs', via: 'Pinjore, Dharampur' },
  { to: 'Manali', km: 310, hrs: '8–9 hrs', via: 'Bilaspur, Mandi, Kullu' },
  { to: 'Kasol', km: 270, hrs: '7–8 hrs', via: 'Mandi, Bhuntar' },
  { to: 'Dharamshala', km: 240, hrs: '5–6 hrs', via: 'Una, Kangra' },
  { to: 'Amritsar', km: 230, hrs: '4–5 hrs', via: 'Ludhiana, Jalandhar' },
  { to: 'Delhi', km: 250, hrs: '4.5–5 hrs', via: 'Ambala, Karnal' },
  { to: 'Dalhousie', km: 320, hrs: '7–8 hrs', via: 'Una, Chamba road' },
];

export const FLEET = [
  { name: 'Swift Dzire / Etios', kind: 'sedan', photo: 'dzire', type: 'Sedan', seats: '4 + driver', bags: '2 bags', use: 'Airport runs, city trips, couples' },
  { name: 'Maruti Ertiga', kind: 'muv', photo: 'ertiga', type: 'MUV', seats: '6 + driver', bags: '3 bags', use: 'Small families on a budget' },
  { name: 'Toyota Innova Crysta', kind: 'muv', photo: 'innova', type: 'Premium MUV', seats: '6–7 + driver', bags: '4 bags', use: 'Hill trips in comfort' },
  { name: 'Tempo Traveller', kind: 'van', photo: 'tempo', type: 'Van', seats: '12–26 + driver', bags: 'Roof carrier', use: 'Groups, weddings, pilgrimages' },
  { name: 'Force Urbania', kind: 'van', photo: 'urbania', type: 'Luxury van', seats: '12–16 + driver', bags: 'Rear boot', use: 'Premium group tours' },
];

export const SERVICES = [
  { title: 'Airport & railway pickups', text: 'Chandigarh airport and railway station transfers, early morning or late night.' },
  { title: 'Outstation & hill trips', text: 'One-way or round trip to Himachal, Punjab, Delhi and beyond with drivers who know the ghat roads.' },
  { title: 'Local city hire', text: 'Half-day and full-day hire across the Tricity for shopping, meetings or sightseeing.' },
  { title: 'Group & wedding travel', text: 'Tempo Travellers and Urbanias for baraats, office outings and family tours.' },
];

export const FAQS = [
  { q: 'How do I book a taxi?', a: `Call or WhatsApp ${'+91 78147 15146'}, or fill the form on this page. We confirm the vehicle and fare before you travel.` },
  { q: 'What is included in the fare?', a: 'Every quote lists exactly what is included — vehicle, driver and fuel — and what is extra, such as tolls, parking, state entry tax and driver night charges.' },
  { q: 'Do you run 24 hours?', a: 'Yes. Early-morning airport pickups and late-night drops are routine for us.' },
  { q: 'Can I book a one-way taxi to Manali or Shimla?', a: 'Yes. One-way and round-trip bookings are both available to all hill stations.' },
];

// Real photos (Wikimedia Commons, free licences). `npm run images` downloads & optimises them
// into public/images/. Replace any with your own fleet photo using the same file name.
// Force Urbania uses your own photo: public/images/urbania-800.webp + urbania-480.webp (not downloaded).
export const PHOTOS = {
  dzire: { file: 'Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG', alt: 'Silver Maruti Swift Dzire sedan', author: 'Biswarup Ganguly', license: 'CC BY 3.0', widths: [800, 480], ratio: [3, 2] },
  ertiga: { file: 'Maruti_Suzuki_Ertiga(1).jpg', alt: 'Grey Maruti Ertiga MUV', author: 'Akashpbrahmavar', license: 'CC0', widths: [800, 480], ratio: [3, 2] },
  innova: { file: 'Toyota_Innova_Crysta_2.4_Z_front_right.jpg', alt: 'White Toyota Innova Crysta', author: 'Premnath Kudva', license: 'CC BY-SA 4.0', widths: [800, 480], ratio: [3, 2] },
  tempo: { file: 'Force_Traveller,_Leh-Manali_Highway.jpg', alt: 'White Force Tempo Traveller on the Leh–Manali highway', author: 'Yann Forget', license: 'CC BY-SA 3.0', widths: [800, 480], ratio: [3, 2] },
};
