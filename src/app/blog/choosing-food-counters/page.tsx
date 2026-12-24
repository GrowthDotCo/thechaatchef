import type { Metadata } from "next";
export const metadata: Metadata = { title: "Choosing Food Counters for a Celebration", description: "Food counters can add variety, visual interest and movement to a celebration. They can also help guests explore different flavours at their own pace. ...", alternates: { canonical: "/blog/choosing-food-counters" } };
const sections = [
  {
    "heading": "Think about the occasion",
    "body": "Think about the occasion"
  },
  {
    "heading": "Balance variety with clarity",
    "body": "A wedding function, corporate event and family get-together each have a different rhythm. Consider how formal or relaxed the occasion will be, when guests will eat and whether the food counters are the main meal, a snack experience or an additional feature."
  },
  {
    "heading": "Make presentation part of the plan",
    "body": "Balance variety with clarity"
  },
  {
    "heading": "Consider service and logistics",
    "body": "A good spread offers choice without making decisions difficult for guests. Think about the mix of savoury items, chaat, beverages and sweet options. Ask your caterer to help shape a menu that suits the expected guest profile and service window rather than simply adding more dishes."
  },
  {
    "heading": "Ask the right questions",
    "body": "Make presentation part of the plan"
  },
  {
    "body": "The counter is part of the event setting. Consider how it will look alongside the venue decor, how guests will approach it and whether the layout allows people to move comfortably. Share venue photographs or a layout with your catering team when discussing the setup."
  },
  {
    "body": "Consider service and logistics"
  },
  {
    "body": "The number of guests, service duration, available space and venue facilities all affect how a counter should be planned. Discuss setup access, staffing, replenishment and the sequence of service in advance. Confirm any venue-specific requirements before the event date."
  },
  {
    "body": "Ask the right questions"
  },
  {
    "body": "When comparing food counter options, ask what is included, how the menu can be adapted, what details the team needs from the venue and when the final arrangements should be confirmed. Clear communication helps avoid surprises."
  }
];
export default function Article(){return <main><section className="menu-hero"><div className="section-inner"><div className="section-kicker">The Chaat Chef Journal · Event planning</div><h1>Choosing Food Counters for a Celebration</h1><p>Food counters can add variety, visual interest and movement to a celebration. They can also help guests explore different flavours at their own pace. To make the setup feel considered rather than crowded, plan the counters around the event, the venue and the people attending.</p></div></section><article className="section article-section"><div className="article-body"><p className="article-intro">Food counters can add variety, visual interest and movement to a celebration. They can also help guests explore different flavours at their own pace. To make the setup feel considered rather than crowded, plan the counters around the event, the venue and the people attending.</p>{sections.map((section)=><section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}<div className="article-cta"><h2>Planning an event in the Tricity?</h2><p>The Chaat Chef & Co. offers chaat-led experiences and additional catering options for weddings, corporate events and gatherings across Chandigarh, Mohali and Panchkula. Share your occasion, date and venue to start planning a setup that fits.</p><a className="button" href="https://wa.me/919915838943">Discuss your event ↗</a></div><p className="article-back"><a href="/blog">← Back to the journal</a></p></div></article></main>}
