import type { ReactNode } from "react";

type RegionalLocationPageProps = {
  region: string;
  eyebrow: string;
  headline: ReactNode;
  intro: string;
  detailTitle: string;
  detail: string;
  planningTitle: string;
  planning: string;
};

export default function RegionalLocationPage({ region, eyebrow, headline, intro, detailTitle, detail, planningTitle, planning }: RegionalLocationPageProps) {
  return <main>
    <section className="location-hero">
      <div className="section-inner">
        <div className="section-kicker">{eyebrow}</div>
        <h1>{headline}</h1>
        <p>{intro}</p>
        <div className="hero-actions">
          <a className="button" href="https://wa.me/919915838943">Enquire for {region} ↗</a>
          <a className="button-outline" href="/menu">Explore the menu</a>
        </div>
      </div>
    </section>
    <section className="section location-content">
      <div className="section-inner">
        <div className="location-content-grid">
          <article><span>✳</span><h2>Food for the occasion</h2><p>Discuss chaat-led catering, live counter experiences and menu options for weddings, corporate gatherings and private celebrations.</p></article>
          <article><span>✳</span><h2>{detailTitle}</h2><p>{detail}</p></article>
          <article><span>✳</span><h2>{planningTitle}</h2><p>{planning}</p></article>
        </div>
        <div className="location-bottom">
          <div><div className="section-kicker">Start planning</div><h2>Let's talk about<br/>your event.</h2><p>Share your event date, venue, approximate guest count and the kind of catering experience you're considering. The team can discuss availability and practical arrangements.</p><a className="button" href="https://wa.me/919915838943">WhatsApp The Chaat Chef ↗</a></div>
          <div className="nearby-links"><span>Explore more service areas</span><a href="/chaat-catering-in-chandigarh">Chandigarh ↗</a><a href="/chaat-catering-in-mohali">Mohali ↗</a><a href="/chaat-catering-in-panchkula">Panchkula ↗</a><a href="/chaat-catering-in-punjab">Punjab ↗</a><a href="/chaat-catering-in-shimla">Shimla & Himachal ↗</a><a href="/chaat-catering-in-delhi">Delhi ↗</a></div>
        </div>
      </div>
    </section>
  </main>;
}
