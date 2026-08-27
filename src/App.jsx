import "./App.css";

function App() {
  return (
    <div className="website">
      {/* Navbar */}
      <nav>
        <h2>leadHERs</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#events">Events</a>
          <a href="#join">Join Us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <p className="small-text">A community for ambitious girls</p>

          <h1>
            Girls who lead,
            <br />
            <span>girls who inspire.</span>
          </h1>

          <p className="description">
            leadHERs is a space where young women connect, learn,
            share ideas and grow together.
          </p>

          <a href="#join" className="button">
            Join the community
          </a>
        </div>

        <div className="flower">✿</div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <p className="small-text">OUR PURPOSE</p>
        <h2>We grow together.</h2>

        <p>
          leadHERs brings together girls with big ideas and bigger dreams.
          We believe that when women support women, everyone gets stronger.
        </p>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <p className="small-text">WHAT WE DO</p>
        <h2>Learn. Connect. Lead.</h2>

        <div className="cards">
          <div className="card">
            <span>01</span>
            <h3>Workshops</h3>
            <p>Learn new skills and discover your potential.</p>
          </div>

          <div className="card">
            <span>02</span>
            <h3>Meetups</h3>
            <p>Meet inspiring girls and build meaningful connections.</p>
          </div>

          <div className="card">
            <span>03</span>
            <h3>Projects</h3>
            <p>Turn your ideas into something real.</p>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="join">
        <p className="small-text">READY TO START?</p>

        <h2>There is a place for your voice.</h2>

        <p>
          Come be part of a community that believes in you.
        </p>

        <button>Join leadHERs</button>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 leadHERs</p>
        <p>Made with purpose & creativity.</p>
      </footer>
    </div>
  );
}

export default App;