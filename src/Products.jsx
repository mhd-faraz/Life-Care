import { useState } from 'react'

// price: add MRP as a number to show the discounted price
const DISCOUNT = 10
const P = (id, cat, icon, brand, name, about, use, price) => ({ id, cat, icon, brand, name, about, use, price })
const ITEMS = [
  P('rx', 'Medicines', '💊', 'Pharmacy', 'Prescription Medicines', 'Send a photo of your prescription and we will check availability.', 'Valid prescription required'),
  P('fever-pain', 'Medicines', '🌡️', 'Pharmacy', 'Fever and Pain Relief', 'Common medicines for fever, headache and body pain.', 'Ask our pharmacist first'),
  P('cough-cold', 'Medicines', '🤧', 'Pharmacy', 'Cough and Cold', 'Syrups, lozenges and other relief for cold and sore throat.', 'Ask our pharmacist first'),
  P('digestion', 'Medicines', '🥤', 'Pharmacy', 'Digestion and ORS', 'ORS, antacids and digestive care for the whole family.', 'Ask our pharmacist first'),
  P('diabetes', 'Medicines', '🩸', 'Pharmacy', 'Diabetes and BP Care', 'Your regular medicines, test strips and lancets.', 'As prescribed by your doctor'),
  P('first-aid', 'Medicines', '🩹', 'Pharmacy', 'First Aid', 'Bandages, antiseptic, cotton and dressing material.', 'Keep a kit at home'),
  P('ubtan-facewash', 'Skin care', '🧴', 'Mamaearth', 'Ubtan Face Wash', 'A face wash with turmeric and saffron that cleans dirt and helps reduce the look of tan.', 'Daily use, for dull or tanned skin'),
  P('vitaminc-facewash', 'Skin care', '🍊', 'Mamaearth', 'Vitamin C Face Wash', 'A gentle cleanser with vitamin C and turmeric for fresh, brighter looking skin.', 'Daily use, for dull skin'),
  P('salicylic-facewash', 'Skin care', '🫧', 'The Derma Co', 'Salicylic Acid Face Wash', 'Cleans excess oil from pores. Often chosen for oily and acne-prone skin.', 'Oily skin. Patch test first'),
  P('niacinamide-serum', 'Skin care', '💧', 'The Derma Co', 'Niacinamide Serum', 'A light serum that helps with the look of marks, oiliness and open pores.', 'Apply a few drops on clean skin'),
  P('sunscreen', 'Skin care', '☀️', 'The Derma Co', 'Hyaluronic Sunscreen Aqua Gel', 'A light, gel-type sunscreen that protects from the sun without feeling heavy.', 'Apply before going out'),
  P('onion-shampoo', 'Hair care', '🧅', 'Mamaearth', 'Onion Shampoo', 'A cleansing shampoo with onion and plant keratin for weak, frizzy hair.', '2 to 3 times a week'),
  P('diapers', 'Baby care', '👶', 'Baby essentials', 'Baby Diapers', 'Soft, absorbent diapers. Ask us for the right size for your baby’s weight.', 'Sizes by baby weight'),
  P('baby-lotion', 'Baby care', '🍼', 'Baby essentials', 'Baby Lotion', 'A mild moisturiser that keeps delicate skin soft after bath time.', 'After bath'),
  P('baby-soap', 'Baby care', '🛁', 'Baby essentials', 'Baby Soap', 'A mild soap made for a baby’s sensitive skin.', 'Bath time'),
  P('adult-diapers', 'Senior care', '🧓', 'Senior essentials', 'Adult Diapers', 'Comfortable protection for elderly and bedridden family members.', 'Sizes by waist'),
  P('bp-monitor', 'Health devices', '🩺', 'Health devices', 'Digital BP Monitor', 'Check blood pressure at home. We can show you how to use it.', 'Home monitoring'),
  P('thermometer', 'Health devices', '🌡️', 'Health devices', 'Digital Thermometer', 'A quick, easy-to-read thermometer that every home should keep.', 'All ages'),
  P('durex', 'Sexual wellness', '🛡️', 'Durex', 'Durex Condoms', 'Condoms that help protect against pregnancy and STIs when used correctly.', 'For adults. Check the expiry date'),
  P('manforce', 'Sexual wellness', '🛡️', 'Manforce', 'Manforce Condoms', 'Condoms available in different variants. Ask us for what is in stock.', 'For adults. Check the expiry date'),
]
const CATS = ['All', ...new Set(ITEMS.map((i) => i.cat))]

// category colour and drawn pack shape
const LOOK = {
  'Medicines': ['#0f7b5f', 'box'],
  'Skin care': ['#e8745a', 'tube'],
  'Hair care': ['#8a4f9e', 'bottle'],
  'Baby care': ['#3d8fc4', 'bottle'],
  'Senior care': ['#b7791f', 'box'],
  'Health devices': ['#17806d', 'box'],
  'Sexual wellness': ['#5b4bb7', 'box'],
}

export default function Products({ wa }) {
  const [cat, setCat] = useState('All')
  return (
    <section id="products">
      <h2>What we offer</h2>
      <p className="sub">{DISCOUNT}% off on these products. Ask on WhatsApp for today’s price and stock.</p>
      <div className="filters">
        {CATS.map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="shelf">
        {ITEMS.filter((i) => cat === 'All' || i.cat === cat).map((i) => (
          <article className="product" key={i.id} style={{ '--c': LOOK[i.cat][0] }}>
            <div className="media">
              <div className={`pack ${LOOK[i.cat][1]}`} aria-hidden="true"><span>{i.icon}</span><b>{i.name}</b></div>
              <em>{DISCOUNT}% OFF</em>
            </div>
            <div className="info">
              <small>{i.brand}</small>
              <h3>{i.name}</h3>
              <p>{i.about}</p>
              <p className="use">{i.use}</p>
              {i.price && <p className="price"><b>₹{Math.round(i.price * (1 - DISCOUNT / 100))}</b> <s>₹{i.price}</s></p>}
              <a className="btn wa" href={wa(`Hello, I want to order ${i.brand} ${i.name}.`)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}