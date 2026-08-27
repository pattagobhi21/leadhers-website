import "./App.css";

const events = [
  { date: "07", month: "SEP", title: "Girls Who Lead", type: "Community night" },
  { date: "21", month: "SEP", title: "The Bloom Room", type: "Creative workshop" },
  { date: "05", month: "OCT", title: "LeadHERs Social", type: "Members only" },
];

const girls = [
  { name: "Aanya", role: "Founder", initials: "A" },
  { name: "Maya", role: "Community", initials: "M" },
  { name: "Zara", role: "Creative", initials: "Z" },
  { name: "Isha", role: "Events", initials: "I" },
];

function Flower({ className = "" }) {
  return <div className={`flower ${className}`} aria-hidden="true">✿</div>;
}

export default function App() {
  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />

      <nav className="nav">
        <a className="brand" href="#home">lead<span>HERs</span><i>✿</i></a>
        <div className="nav-links">
          <a href="#story">Our story</a>
          <a href="#events">Events</a>
          <a href="#girls">The girls</a>
        </div>
        <a className="nav-join" href="#join">Join us <span>↗</span></a>
      </nav>

      <main>
        <section className="hero" id="home">
          <Flower className="flower-one" />
          <Flower className="flower-two" />
          <div className="hero-copy">
            <p className="eyebrow"><span>✦</span> a club for girls with big ideas</p>
            <h1>
              she <em>leads.</em>
              <br />
              she <em>creates.</em>
              <br />
              she <strong>becomes.</strong>
            </h1>
            <p className="hero-text">
              leadHERs is a soft place for ambitious girls to meet,
              make things, take up space and grow into who they're becoming.
            </p>
            <div className="hero-actions">
              <a className="button" href="#join">Come join us <span>♡</span></a>
              <a className="quiet-link" href="#story">get to know us ↓</a>
            </div>
          </div>

          <div className="hero-art">
            <div className="ribbon">LEAD • CREATE • CONNECT • BLOOM • </div>
            <div className="portrait-card">
              <div className="portrait-bg">
                <span className="portrait-flower">✽</span>
                <span className="portrait-star">✦</span>
                <div className="portrait-circle">LH</div>
              </div>
              <div className="card-note">you belong here ♡</div>
            </div>
            <div className="sticker sticker-top">girls supporting girls</div>
            <div className="sticker sticker-bottom">est. 2026 ✿</div>
          </div>
        </section>

        <div className="marquee">
          <div>MAKE SPACE FOR HER <span>✿</span> MAKE SPACE FOR HER <span>✿</span> MAKE SPACE FOR HER <span>✿</span></div>
        </div>

        <section className="story section" id="story">
          <div className="section-kicker">01 — OUR STORY</div>
          <div className="story-grid">
            <div>
              <h2>There is room<br />for <em>all of us.</em></h2>
            </div>
            <div className="story-copy">
              <p className="large">
                We started leadHERs because becoming your best self is a lot more fun when you don't have to do it alone.
              </p>
              <p>
                This is a club for conversations that go deeper, friendships that stick, ideas that get a little wild and women who want to cheer each other on.
              </p>
              <a className="underlined" href="#join">Find your girls <span>→</span></a>
            </div>
          </div>
        </section>

        <section className="events section" id="events">
          <div className="section-kicker">02 — WHAT'S ON</div>
          <div className="section-heading">
            <h2>Come for the event,<br /><em>stay for the girls.</em></h2>
            <p>Little moments. Big conversations. Lots of flowers.</p>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <a className="event" href="#join" key={event.title}>
                <div className="event-date"><strong>{event.date}</strong><span>{event.month}</span></div>
                <div className="event-info"><small>{event.type}</small><h3>{event.title}</h3></div>
                <span className="event-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="girls section" id="girls">
          <div className="section-kicker">03 — THE GIRLS</div>
          <div className="girls-heading">
            <h2>Meet the<br /><em>leadHERs.</em></h2>
            <p>Different stories, different dreams, one very cute community.</p>
          </div>
          <div className="girls-grid">
            {girls.map((girl, index) => (
              <article className={`girl-card card-${index + 1}`} key={girl.name}>
                <div className="girl-photo"><span>{girl.initials}</span><i>✿</i></div>
                <div className="girl-meta"><h3>{girl.name}</h3><p>{girl.role}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="join" id="join">
          <Flower className="join-flower" />
          <div className="join-inner">
            <p className="eyebrow">♡ you found your people</p>
            <h2>Ready to<br /><em>bloom?</em></h2>
            <p>Pull up a chair. There's always room at the table.</p>
            <a className="button light" href="mailto:hello@leadhers.club">Join leadHERs <span>♡</span></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">lead<span>HERs</span><i>✿</i></a>
        <p>made with love, ambition & a little bit of glitter</p>
        <a href="#home">back to top ↑</a>
      </footer>
    </div>
  );
}
