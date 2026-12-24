const services = [
  { title: "Live Chaat Counters", text: "A lively street-food experience with freshly prepared favourites and engaging live service for your guests." },
  { title: "Wedding Catering", text: "Thoughtfully presented food experiences for wedding celebrations, functions and special gatherings." },
  { title: "Corporate & Private Events", text: "Memorable catering experiences for corporate events, celebrations and get-togethers." },
  { title: "Luxury Wedding Boxes", text: "Curated food gifting and premium wedding box experiences for your celebrations." },
  { title: "Premium Fruit Stations", text: "Fresh fruit presentations designed to complement elegant event settings." },
  { title: "Beverages & More", text: "Beverage counters and additional catering experiences tailored to your event." },
];

export default function Home() {
  return <>
    <header className="site-nav"><a className="brand" href="/">THE CHAAT CHEF & CO.</a><nav className="nav-links"><a href="#services">Services</a><a href="/menu">Menu</a><a href="/gallery">Gallery</a><a href="/blog">Journal</a><a href="#contact">Contact</a></nav><a className="nav-cta" href="https://wa.me/919915838943">Enquire Now</a></header>
    <main>
      <section className="hero"><div className="hero-inner"><div className="eyebrow">Elevating Events With Culinary Excellence</div><h1>Where every <em>flavour</em> tells a story.</h1><p>Chaat counters and curated catering experiences for weddings, corporate events and celebrations across Chandigarh, Mohali and Panchkula.</p><div className="hero-actions"><a className="button" href="https://wa.me/919915838943">Plan Your Event</a><a className="button-outline" href="/menu">Explore Our Menu</a></div></div></section>
      <section className="section"><div className="section-inner"><div className="section-kicker">The Chaat Chef Experience</div><h2>Not just catering.<br/>A flavourful experience.</h2><p className="lead">From vibrant live chaat counters to premium event presentations, we bring people together through food, thoughtful details and warm hospitality.</p></div></section>
      <section className="section" id="services" style={{background:"#f2e6d0"}}><div className="section-inner"><div className="section-kicker">What We Create</div><h2>Made for moments<br/>worth celebrating.</h2><div className="service-grid">{services.map((service)=><article className="service-card" key={service.title}><h3>{service.title}</h3><p>{service.text}</p></article>)}</div></div></section>
      <section className="section dark-section"><div className="section-inner"><div className="section-kicker">Serving the Tricity</div><h2>Good food travels<br/>across the city.</h2><p className="lead">Explore our catering services for Chandigarh, Mohali and Panchkula, with dedicated information for each location.</p><div className="hero-actions"><a className="button" href="/chaat-catering-in-chandigarh">Chandigarh</a><a className="button" href="/chaat-catering-in-mohali">Mohali</a><a className="button" href="/chaat-catering-in-panchkula">Panchkula</a></div></div></section>
      <section className="section contact-band" id="contact"><div className="section-inner"><div className="section-kicker">Let's Make It Memorable</div><h2>Tell us what you're celebrating.</h2><p className="lead">Share your event date, location and guest count. Our team can help you plan the right catering experience.</p><div className="hero-actions" style={{justifyContent:"center"}}><a className="button" href="https://wa.me/919915838943">WhatsApp +91 99158 38943</a><a className="button-outline" href="mailto:thechaatchef.orig.one@gmail.com">Email Us</a></div></div></section>
    </main>
    <footer className="footer"><span>© {new Date().getFullYear()} The Chaat Chef & Co.</span><span>Chandigarh · Mohali · Panchkula</span><span><a href="/privacy-policy">Privacy</a></span></footer>
  </>;
}
