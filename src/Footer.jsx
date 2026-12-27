export default function Footer({ shop, wa }) {
  return (
    <footer id="contact">
      <div className="f-top">
        <h2>Your health is our priority.</h2>
        <p>Right medicine, honest advice, every day.</p>
        <a className="btn wa" href={wa('Hello!')} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
      </div>
      <div>
        <h3>{shop.name}</h3>
        <p>Care for children, adults and seniors.</p>
        <p>Owner: <b>Hashir Ahmad</b></p>
      </div>
      <div>
        <h3>Quick links</h3>
        <a href="#top">Home</a><a href="#about">About us</a><a href="#products">Products</a><a href="#location">Store location</a>
      </div>
      <div>
        <h3>Contact</h3>
        <a href={`tel:+${shop.whatsapp}`}>📞 Call us</a>
        <a href={shop.instagram} target="_blank" rel="noreferrer">📷 Instagram</a>
        <p>📍 {shop.address}</p>
      </div>
      <p className="f-end">Take medicines only as advised. Keep them away from children.<br />© 2026 {shop.name}</p>
    </footer>
  )
}