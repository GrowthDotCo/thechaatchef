import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Plan a Live Chaat Counter for a Wedding",
  description: "A practical guide to planning a live chaat counter for a wedding, from menu choices and guest flow to venue logistics and event details.",
  alternates: { canonical: "/blog/planning-live-chaat-counter" },
};

const sections = [
  {
    heading: "Start with the function and guest experience",
    body: "Think about which wedding function the counter is for, when it will operate and how it fits into the wider food plan. A daytime function, an evening celebration and a late-night gathering may call for different menus and service timings. Consider the age range and preferences of your guests, and discuss the balance between familiar chaat favourites and dishes that add variety.",
  },
  {
    heading: "Choose the right menu",
    body: "A menu should be appealing but practical to serve. Discuss the dishes, accompaniments, spice preferences and any dietary requirements with your caterer. Ask how the menu will be presented and how guests will understand the available options. The Chaat Chef & Co. menu includes categories spanning chaat favourites, regional street-food classics, South Indian options, beverages and desserts, giving you a starting point for the conversation.",
  },
  {
    heading: "Plan space and guest flow",
    body: "The counter should be easy to find without interrupting the movement of guests or service staff. Share the venue layout, counter location, available space and expected guest count with your catering team. It is also useful to confirm access, power or other venue facilities if required, setup timings and the service window.",
  },
  {
    heading: "Confirm the event brief",
    body: "Before finalising arrangements, bring the key details together: date, venue, function schedule, guest estimate, menu preferences and contact person on the day. This gives everyone a shared understanding of the plan and helps the team discuss availability and practical requirements.",
  },
];

export default function Article() {
  return (
    <main>
      <section className="menu-hero">
        <div className="section-inner">
          <div className="section-kicker">The Chaat Chef Journal · Event planning</div>
          <h1>How to Plan a Live Chaat Counter for a Wedding</h1>
          <p>A live chaat counter can become one of the most sociable parts of a wedding celebration. It gives guests a place to gather, choose familiar favourites and enjoy food being prepared as part of the event. The best results come from planning the counter as part of the overall guest experience, not treating it as an afterthought.</p>
        </div>
      </section>
      <article className="section article-section">
        <div className="article-body">
          <p className="article-intro">A live chaat counter can become one of the most sociable parts of a wedding celebration. It gives guests a place to gather, choose familiar favourites and enjoy food being prepared as part of the event. The best results come from planning the counter as part of the overall guest experience, not treating it as an afterthought.</p>
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <div className="article-cta">
            <h2>Planning an event across North India?</h2>
            <p>A thoughtful counter adds more than food. It creates a moment for guests to pause, interact and enjoy the celebration together. The Chaat Chef & Co. caters for events across Punjab, Himachal Pradesh, Delhi and the Chandigarh region. Get in touch to discuss your event requirements.</p>
            <a className="button" href="https://wa.me/919915838943">Discuss your event ↗</a>
          </div>
          <p className="article-back"><a href="/blog">← Back to the journal</a></p>
        </div>
      </article>
    </main>
  );
}
