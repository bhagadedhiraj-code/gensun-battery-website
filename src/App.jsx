import React from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BatteryCharging, CheckCircle2, MapPin, Menu, Phone, ShieldCheck, MessageCircle, Factory, Zap } from 'lucide-react'
import { business, products, formatPrice, whatsappUrl } from './data'

function CallButton({ phone, children = 'Call Now' }) {
  return <a className="btn btn-call" href={`tel:+91${phone}`}><Phone size={17} />{children}</a>
}
function WhatsAppButton({ phone, product, children = 'WhatsApp Enquiry' }) {
  return <a className="btn btn-whatsapp" href={whatsappUrl(phone, product)} target="_blank" rel="noreferrer"><MessageCircle size={17} />{children}</a>
}
function Header() {
  return <header className="header">
    <div className="container nav-wrap">
      <Link to="/" className="brand"><img src="/images/gensun-logo.jpg" alt="Gensun Battery logo" /></Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <a href="/#products">Products</a>
        <a href="/#about">About Us</a>
        <a href="/#contact">Contact</a>
      </nav>
      <a className="header-call" href={`tel:+91${business.phoneNumbers[0]}`}><Phone size={17}/> Call Us</a>
    </div>
  </header>
}
function Footer() {
  return <footer className="footer" id="contact"><div className="container footer-grid">
    <div><img className="footer-logo" src="/images/gensun-logo.jpg" alt="Gensun Battery"/><p>Powering Every Journey.</p></div>
    <div><h3>Contact Gensun</h3>{business.phoneNumbers.map(n=><a className="footer-link" href={`tel:+91${n}`} key={n}><Phone size={15}/> +91 {n}</a>)}<a className="footer-link" href={business.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={15}/>{business.address}</a></div>
    <div><h3>Quick links</h3><a className="footer-link" href="/#products">Our Batteries</a><a className="footer-link" href="/#about">About Gensun</a><a className="footer-link" href={business.mapsUrl} target="_blank" rel="noreferrer">Google Maps location</a></div>
  </div><div className="copyright">© {new Date().getFullYear()} Gensun Battery Manufacturing Company. All rights reserved.</div></footer>
}
function ProductCard({ product }) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image-link">
      <img className="product-image" src={product.image} alt={`Gensun battery model ${product.model}`} loading="lazy"/>
    </Link>
    <div className="product-content">
      <div className="model-line"><span>GENSUN BATTERY</span><span className="warranty"><ShieldCheck size={14}/> {product.warranty}</span></div>
      <h3>Model {product.model}</h3><div className="price">{formatPrice(product.price)}</div>
      <div className="card-actions"><Link className="btn btn-red" to={`/product/${product.id}`}>View Details <ArrowRight size={16}/></Link></div>
    </div>
  </article>
}
function Home() {
  return <>
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow">GENSUN BATTERY MANUFACTURING</span><h1>Powering Every <em>Journey.</em></h1><p>Quality battery solutions with dependable performance for your power needs.</p><div className="hero-actions"><a href="#products" className="btn btn-red">Explore Batteries <ArrowRight size={17}/></a><a href={business.mapsUrl} className="text-link" target="_blank" rel="noreferrer"><MapPin size={17}/> Find our location</a></div><div className="hero-points"><span><CheckCircle2/> 36-month warranty</span><span><Factory/> In-house manufacturing</span></div></div>
      <div className="hero-visual"><img src="/images/hero-battery.svg" alt="Illustration of a Gensun automotive battery"/></div>
    </div></section>
    <section className="section container" id="products"><div className="section-heading"><div><span className="eyebrow">OUR CATALOGUE</span><h2>Explore Our Battery Range</h2><p>Choose a model to view its price, warranty and enquiry details.</p></div><span className="count">{products.length} Models</span></div><div className="product-grid">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div></section>
    <section className="about-section" id="about"><div className="container about-grid"><div className="about-mark"><BatteryCharging size={76}/><span>GENSUN</span><small>POWERING EVERY JOURNEY</small></div><div><span className="eyebrow">WHO WE ARE</span><h2>About Gensun Battery</h2><p>{business.about}</p><div className="about-facts"><div><strong>19 Feb 2026</strong><span>Established</span></div><div><strong>36 Months</strong><span>Listed warranty</span></div><div><strong>In-house</strong><span>Manufacturing</span></div></div></div></div></section>
    <section className="section container contact-strip"><div><span className="eyebrow">GET IN TOUCH</span><h2>Need help choosing a battery?</h2><p>Contact our team for product information, pricing and fitment guidance.</p></div><div className="contact-actions"><CallButton phone={business.phoneNumbers[0]}>Call 9823464255</CallButton><WhatsAppButton phone={business.phoneNumbers[0]}/></div></section>
  </>
}
function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p=>p.id===id)
  if (!product) return <main className="container not-found"><h1>Product not found</h1><Link className="btn btn-red" to="/">Back to products</Link></main>
  return <main className="container detail-page">
    <Link to="/#products" className="back-link"><ArrowLeft size={17}/> Back to all batteries</Link>
    <div className="detail-grid"><div className="detail-photo"><img src={product.image} alt={`Gensun battery model ${product.model}`}/></div><div className="detail-info"><span className="eyebrow">GENSUN BATTERY PRODUCT</span><h1>Model {product.model}</h1><div className="detail-price">{formatPrice(product.price)}</div><div className="warranty-large"><ShieldCheck/> {product.warranty} Warranty</div><p>{product.description}</p><div className="notice"><strong>Need fitment guidance?</strong><br/>Contact Gensun Battery with your vehicle details to confirm suitability and fitting requirements.</div><h3>Contact about this model</h3><div className="detail-buttons">{business.phoneNumbers.map(n=><CallButton phone={n} key={n}>Call +91 {n}</CallButton>)}</div><div className="detail-buttons">{business.phoneNumbers.map(n=><WhatsAppButton phone={n} product={product} key={n}>WhatsApp +91 {n}</WhatsAppButton>)}</div><p className="small-note">WhatsApp message automatically includes Model {product.model} and its listed price.</p></div></div>
    <section className="other-products"><h2>Explore other models</h2><div className="mini-products">{products.filter(p=>p.id!==product.id).slice(0,3).map(p=><Link to={`/product/${p.id}`} key={p.id}>Model {p.model}<span>{formatPrice(p.price)}</span></Link>)}</div></section>
  </main>
}
function App() {
  return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/product/:id" element={<ProductDetail/>}/><Route path="*" element={<main className="container not-found"><h1>Page not found</h1><Link to="/" className="btn btn-red">Go home</Link></main>}/></Routes><Footer/><a className="floating-wa" href={whatsappUrl(business.phoneNumbers[0])} target="_blank" rel="noreferrer" aria-label="WhatsApp Gensun Battery"><MessageCircle/></a></>
}
export default App
