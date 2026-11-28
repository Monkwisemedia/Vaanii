import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { ChatDemo } from "@/components/ChatDemo";
import { StatCounter } from "@/components/StatCounter";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Pricing } from "@/components/Pricing";
import { DemoRequestForm } from "@/components/DemoRequestForm";
import { SiteFooter } from "@/components/SiteFooter";
import { PLAN_NOTES } from "@/lib/site";

const INTEGRATIONS = [
  {
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
      </>
    ),
    title: "CRM systems",
    body: "Push qualified leads and full conversation history into your sales pipeline.",
    tag: "Included",
  },
  {
    icon: (
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </>
    ),
    title: "E-commerce stores",
    body: "Sync inventory, prices and orders with the store you already run.",
    tag: "Included",
  },
  {
    icon: (
      <>
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <path d="M1 10h22" />
      </>
    ),
    title: "Payment flows",
    body: "Guide customers from chat straight to a UPI or Razorpay checkout.",
    tag: "Included",
  },
  {
    icon: (
      <>
        <path d="M12 2 2 7l10 5 10-5-10-5z" />
        <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
      </>
    ),
    title: "Custom workflows",
    body: "Your CRM, ERP or internal systems connected — quoted by complexity.",
    tag: "Business & 360",
  },
];

const FEATURES = [
  {
    cls: "f--wide f--feat",
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    title: "Instant replies, 24/7",
    body: "Vaanii first response under 3 seconds — at midnight, on Holi, during your team’s lunch break. Nobody waits.",
  },
  {
    cls: "f--reg",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="m19 8 2 2 4-4" />
      </>
    ),
    title: "Lead qualification",
    body: "Asks budget, requirement and timeline — separates serious buyers from browsers before your team spends a minute.",
  },
  {
    cls: "f--tall",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    title: "Books appointments",
    body: "Offers real open slots from your Google or Calendly calendar, confirms, and sends the reminder the day before.",
  },
  {
    cls: "f--tall",
    icon: (
      <>
        <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        <path d="M14 2v6h6M9 13l2 2 4-4" />
      </>
    ),
    title: "Catalogue, quotes & payment links",
    body: "Trained on your catalogue — recommends the right product, shares quotes and a UPI or Razorpay link right in the thread.",
  },
  {
    cls: "f--reg",
    icon: (
      <>
        <path d="M5 8h14M5 8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </>
    ),
    title: "Smart human handoff",
    body: "Your rules: high value, angry tone, or “talk to someone” — it steps aside and briefs the human.",
  },
  {
    cls: "f--reg",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 4 5-6" />
      </>
    ),
    title: "Quick follow-ups",
    body: "Leads who go quiet get a nudge at the right time — inside the 24-hour window, or with an approved template after it. In every plan.",
  },
  {
    cls: "f--reg",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
      </>
    ),
    title: "CRM, pipeline & assignment",
    body: "Every lead lands in a full CRM and sales pipeline on the Vaanii platform. Assign hot leads to salespeople with the entire chat history attached.",
  },
  {
    cls: "f--reg",
    icon: (
      <>
        <path d="M12 2v20M2 12h20" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    title: "Daily reports",
    body: "Every morning: qualified leads, won leads, and the reasons people weren’t interested — so you know exactly what to fix.",
  },
];

const CASES = [
  {
    tag: "D2C & e-commerce",
    title: "Turns enquiries into checkouts",
    body: "Answers “price?” and “COD available?”, shares the product, drops the payment link, recovers the abandoned cart.",
  },
  {
    tag: "Real estate",
    title: "Qualifies before you call",
    body: "Qualifies property enquiries, books site visits and follows up until they buy.",
  },
  {
    tag: "Clinics & doctors",
    title: "Fills the appointment book",
    body: "Books appointments on WhatsApp, cuts no-shows and brings patients back for follow-ups.",
  },
  {
    tag: "Auto detailing & car care",
    title: "Rebooks the next service",
    body: "Reminds customers when their wash, coating or service is due — and rebooks on WhatsApp.",
  },
  {
    tag: "Salons & spas",
    title: "Keeps the chairs full",
    body: "Bookings, reminders and rebooking for hair, skin, nail and spa appointments.",
  },
  {
    tag: "Gyms & fitness studios",
    title: "Converts trials into members",
    body: "Converts trial enquiries, reminds renewals and wins back members who stopped coming.",
  },
  {
    tag: "Coaching & education",
    title: "Never misses an admission lead",
    body: "Answers admission enquiries, books demo classes and reminds about fees and batches.",
  },
  {
    tag: "Retail stores & showrooms",
    title: "Brings walk-ins back",
    body: "Follows up showroom walk-ins, collects feedback and brings customers back with offers.",
  },
  {
    tag: "Travel agencies",
    title: "Follows up until the booking",
    body: "Qualifies trip enquiries, sends itineraries and follows up until the booking.",
  },
];

const INSTAGRAM = [
  {
    tag: "01",
    title: "Comments to DM",
    body: "Keyword triggers on posts, reels and lives. Auto-reply to the comment publicly and send the details privately.",
  },
  {
    tag: "02",
    title: "AI sales agent in DMs",
    body: "Answers questions, shares catalogue and quotes, captures name and number, and books calls.",
  },
  {
    tag: "03",
    title: "Story replies & mentions",
    body: "Instantly responds when people reply to or mention you in stories.",
  },
  {
    tag: "04",
    title: "Smart follow-ups",
    body: "Re-engages leads within Instagram’s messaging window, or moves them to WhatsApp with their consent.",
  },
];

const FAQ = [
  {
    q: "Does it use my own WhatsApp number or Instagram account?",
    a: "Yes. Vaanii runs on your existing WhatsApp number and/or Instagram account. Your customers see your brand and your name — never ours.",
  },
  {
    q: "Do my customers need to install anything?",
    a: "No. It’s the same WhatsApp or Instagram they already have on their phone. Nothing to download, no new app, no link to click.",
  },
  {
    q: "Can I keep using the WhatsApp app on my phone?",
    a: "Yes — with WhatsApp’s coexistence option you can keep the Business App on your phone while Vaanii runs on the same number, or use a fresh number dedicated to the API.",
  },
  {
    q: "Which languages does it handle?",
    a: "Hindi, English and Hinglish, on every plan.",
  },
  {
    q: "What counts as a new lead in my plan?",
    a: "A lead is a unique new contact per day across your connected channels. Repeat messages from the same person are not counted again.",
  },
  {
    q: "How long until it’s live?",
    a: "About 10 minutes once your accounts are connected — no developers needed. We set up your WhatsApp Business number and Instagram account through Meta and handle the verification paperwork.",
  },
  {
    q: "When does a human take over?",
    a: "On your rules — big orders, complaints, or a customer asking for a person. The chat moves to your team inbox with the full history attached.",
  },
  {
    q: "Can I also send bulk WhatsApp broadcasts?",
    a: "Yes. Broadcasts run on Meta’s official WhatsApp Business Platform with approved templates and opt-in tracking — CSV/Excel import, segments, scheduling and read tracking, with the AI agent handling every reply. Ask us to switch it on.",
  },
  {
    q: "Can I cancel?",
    a: "Any time — cancelling stops your next renewal. No exit fee.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      <main id="top" className="thread">
        {/* HERO */}
        <section className="wrap hero" id="hero">
          <div className="hero__grid">
            <div>
              <span className="hero__time">23:58 &nbsp;·&nbsp; shop is shut</span>
              <h1>
                Every customer replied to in <span className="accent">3 seconds</span>. Even at 2 AM.
              </h1>
              <p className="hero__sub">
                Vaanii reads, answers, qualifies and books — on your own WhatsApp number or
                Instagram account, in Hindi, English and Hinglish, while your team sleeps.
              </p>
              <div className="hero__actions">
                <a className="btn btn--lg" href="#pricing">
                  Choose plan{" "}
                  <span className="btn__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
                <a className="btn btn--ghost btn--lg" href="#how">
                  See how it works
                </a>
              </div>
              <p className="hero__micro">
                <span>No app for your customers</span>
                <span>Works on your existing number or account</span>
                <span>Live in 10 minutes</span>
              </p>
            </div>
            <ChatDemo />
          </div>
        </section>

        {/* PROOF */}
        <section className="proof">
          <Reveal as="div" className="wrap proof__inner">
            <p className="proof__label">
              Handling WhatsApp &amp; Instagram conversations for 200+ Indian businesses.
            </p>
            <StatCounter value={3} suffix="s" caption="median first reply" />
            <StatCounter value={90} suffix="%" caption="chats resolved with no human" />
            <StatCounter value={24} suffix="/7" caption="nights, Sundays, festivals" />
          </Reveal>
        </section>

        {/* PROBLEM */}
        <section className="wrap beat" id="problem">
          <span className="beat__time">02:14 &nbsp;·&nbsp; a customer is still awake</span>
          <Reveal>
            <div className="chatblock chatblock--them">
              <div className="chatblock__from">Customer · 02:14</div>
              <p>&ldquo;Hi, price kya hai? Kal chahiye tha&hellip;&rdquo;</p>
            </div>
          </Reveal>
          <Reveal>
            <h2 style={{ marginTop: "1.8rem" }}>A missed message is missed money.</h2>
          </Reveal>
          <Reveal as="ul" className="painlist" group>
            <li>
              <span>
                <b>5 minutes.</b> That&rsquo;s how fast an enquiry goes cold. After that, they&rsquo;ve
                messaged three competitors too.
              </span>
            </li>
            <li>
              <span>
                <b>4 in 10</b> WhatsApp and Instagram enquiries to small businesses never get a
                reply at all.
              </span>
            </li>
            <li>
              <span>
                <b>Nights &amp; Sundays</b> are when people actually have time to shop — and when
                nobody&rsquo;s at the phone.
              </span>
            </li>
          </Reveal>
        </section>

        {/* HOW */}
        <section className="wrap beat" id="how">
          <span className="beat__time">02:15 &nbsp;·&nbsp; Vaanii is already typing</span>
          <Reveal>
            <div className="chatblock chatblock--us">
              <div className="chatblock__from">Vaanii · 02:15</div>
              <p>
                &ldquo;Namaste! 3 options aapke budget mein — pehla ₹13,999&hellip; trial kal 4 PM
                free hai, book kar doon?&rdquo;
              </p>
            </div>
          </Reveal>
          <Reveal>
            <h2 style={{ marginTop: "1.8rem" }}>Live in 10 minutes. No developers needed.</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              Vaanii connects to WhatsApp and Instagram and answers from your own number or
              account — your name, your tone, your catalogue.
            </p>
          </Reveal>
          <Reveal as="div" className="steps" group>
            <div className="step">
              <span className="step__n" />
              <h3>Connect officially</h3>
              <p>
                We set up your WhatsApp Business number and Instagram account through Meta — and
                handle the verification paperwork.
              </p>
            </div>
            <div className="step">
              <span className="step__n" />
              <h3>Train your AI agent</h3>
              <p>Add your catalogue, prices, FAQs and booking slots. The agent learns your tone.</p>
            </div>
            <div className="step">
              <span className="step__n" />
              <h3>Go live</h3>
              <p>
                Switch the agent on for WhatsApp and Instagram, set hand-off rules, and add your
                salespeople.
              </p>
            </div>
            <div className="step">
              <span className="step__n" />
              <h3>Track &amp; scale</h3>
              <p>
                Daily reports on qualified leads, wins and lost reasons. Add more leads or seats as
                you grow.
              </p>
            </div>
          </Reveal>
        </section>

        {/* FEATURES */}
        <section className="wrap beat" id="features">
          <span className="beat__time">09:30 &nbsp;·&nbsp; morning rush</span>
          <Reveal>
            <h2>Everything a good salesperson does — on every chat at once.</h2>
          </Reveal>
          <Reveal as="div" className="bento" group>
            {FEATURES.map((f) => (
              <div key={f.title} className={`f ${f.cls}`}>
                <div className="f__ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{f.icon}</svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* USE CASES */}
        <section className="wrap beat" id="cases">
          <span className="beat__time">13:00 &nbsp;·&nbsp; between customers</span>
          <Reveal>
            <h2>Built for the businesses that live on WhatsApp &amp; Instagram.</h2>
          </Reveal>
          <Reveal as="div" className="cases" group>
            {CASES.map((c) => (
              <div key={c.tag} className="case">
                <span className="case__tag">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* INSTAGRAM */}
        <section className="wrap beat" id="instagram">
          <span className="beat__time">16:30 &nbsp;·&nbsp; someone just commented &ldquo;price&rdquo;</span>
          <Reveal>
            <h2>Turn every Instagram comment into a customer.</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              Someone comments &ldquo;price&rdquo; on your reel — they get a DM with the product,
              price and a link in seconds. The same AI agent then sells, answers and follows up
              inside Instagram.
            </p>
          </Reveal>
          <Reveal as="div" className="cases cases--four" group>
            {INSTAGRAM.map((c) => (
              <div key={c.tag} className="case">
                <span className="case__tag">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </Reveal>
        </section>

        {/* ROI */}
        <section className="wrap beat" id="roi">
          <span className="beat__time">18:45 &nbsp;·&nbsp; the after-work message spike</span>
          <Reveal>
            <h2>What are the missed chats actually costing you?</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              Move the sliders. This is a rough estimate, not a promise — it assumes Vaanii recovers
              about 60% of missed enquiries and 22% of those convert.
            </p>
          </Reveal>
          <Reveal>
            <RoiCalculator />
          </Reveal>
        </section>

        {/* DEMO REQUEST */}
        <section className="wrap beat" id="demo">
          <span className="beat__time">20:05 &nbsp;·&nbsp; one message away</span>
          <Reveal>
            <h2>See Vaanii on your own WhatsApp or Instagram.</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              Tell us about your business and we&rsquo;ll set up a live, working demo on your own
              number — not a generic pitch, an AI agent trained on your actual catalogue and prices.
            </p>
          </Reveal>
          <Reveal>
            <DemoRequestForm />
          </Reveal>
        </section>

        {/* PRICING */}
        <section className="wrap beat" id="pricing">
          <span className="beat__time">21:00 &nbsp;·&nbsp; still open for business</span>
          <Reveal>
            <h2>Plans built around business outcomes.</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              Simple AI plans for responding to enquiries, managing sales opportunities, and
              generating new leads.
            </p>
          </Reveal>
          <Reveal>
            <span className="trust-badge">
              <svg viewBox="0 0 24 24">
                <path d="M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Built on an <b>official Meta Tech Provider</b> platform — WhatsApp Business API &amp;
              Instagram API, no ban risk.
            </span>
          </Reveal>
          <Pricing />
          <div className="pricing__notes">
            <h3>Important plan notes</h3>
            <ul>
              {PLAN_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* INTEGRATIONS */}
        <section className="wrap beat" id="integrations">
          <span className="beat__time">21:20 &nbsp;·&nbsp; closing out the register</span>
          <Reveal>
            <h2>Connects to the tools you already use.</h2>
          </Reveal>
          <Reveal>
            <p className="beat__lead">
              CRM, e-commerce, payments — and custom workflows on AI Business and AI Growth 360.
            </p>
          </Reveal>
          <Reveal as="div" className="integrations" group>
            {INTEGRATIONS.map((i) => (
              <div key={i.title} className={`integration${i.tag === "Included" ? "" : " integration--soon"}`}>
                <div className="integration__ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{i.icon}</svg>
                </div>
                <h3>{i.title}</h3>
                <p>{i.body}</p>
                <span className="integration__tag">{i.tag}</span>
              </div>
            ))}
          </Reveal>
        </section>

        {/* TESTIMONIALS */}
        <section className="wrap beat" id="stories">
          <span className="beat__time">21:40 &nbsp;·&nbsp; wrapping up the day</span>
          <Reveal>
            <h2>The chats kept selling after closing time.</h2>
          </Reveal>
          <Reveal as="div" className="quotes" group>
            <figure className="quote">
              <p>
                &ldquo;We were losing every weekend enquiry. Last month Vaanii booked 34 bridal
                trials while the store was shut.&rdquo;
              </p>
              <figcaption>
                <span className="quote__av" aria-hidden="true">
                  PN
                </span>
                <span>
                  <b>Priya Nair</b>
                  <br />
                  Founder, Kanchi Bridal — Mumbai
                </span>
              </figcaption>
            </figure>
            <figure className="quote">
              <p>
                &ldquo;Patients message at midnight. Now they get a real answer and a slot straight
                away, not at 10 the next morning.&rdquo;
              </p>
              <figcaption>
                <span className="quote__av quote__av--b" aria-hidden="true">
                  RM
                </span>
                <span>
                  <b>Dr. Rohit Menon</b>
                  <br />
                  Smile Studio Dental — Kochi
                </span>
              </figcaption>
            </figure>
            <figure className="quote">
              <p>
                &ldquo;Our team stopped copy-pasting the price list forty times a day. Response time
                went from four hours to seconds.&rdquo;
              </p>
              <figcaption>
                <span className="quote__av quote__av--c" aria-hidden="true">
                  AR
                </span>
                <span>
                  <b>Aditya Rao</b>
                  <br />
                  Growth Lead, FitFuel — Bengaluru
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </section>

        {/* FAQ */}
        <section className="wrap beat" id="faq">
          <span className="beat__time">23:10 &nbsp;·&nbsp; last questions of the night</span>
          <Reveal>
            <h2>Questions people ask before starting.</h2>
          </Reveal>
          <Reveal as="div" className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </Reveal>
        </section>

        {/* FINAL CTA */}
        <section className="wrap final">
          <span className="beat__time" style={{ justifyContent: "center" }}>
            23:59 &nbsp;·&nbsp; the next message is coming
          </span>
          <h2>Start a conversation that sells itself.</h2>
          <p className="final__sub">
            Connect tonight — WhatsApp, Instagram, or both. Wake up to answered chats and booked
            slots.
          </p>
          <div className="compose">
            <span className="compose__ghost">Type a message&hellip;</span>
            <a className="btn btn--lg" href="#pricing">
              Choose plan{" "}
              <span className="btn__arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </div>
          <p className="final__micro">Live in 10 minutes · Cancel anytime · Official Meta platform</p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
