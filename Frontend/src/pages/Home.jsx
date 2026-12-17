
import { useEffect, useRef } from "react";

function StudentIllustration({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 280"
      role="img"
      aria-label="Cartoon college student"
    >
      {/* Shadow */}
      <ellipse cx="110" cy="264" rx="65" ry="10" fill="#26352d" opacity=".12" />

      {/* Backpack */}
      <path
        d="M143 113 Q176 110 178 154 L174 213 Q169 229 148 218 L135 155Z"
        fill="#f1a34a"
        stroke="#26352d"
        strokeWidth="5"
      />

      {/* Legs */}
      <path d="M82 191 L75 239 L67 258 Q65 268 81 268 L103 265 L110 215Z"
        fill="#f2b98e" stroke="#26352d" strokeWidth="5" />
      <path d="M117 193 L132 235 L139 258 Q143 268 158 264 L171 257 L153 230 L151 190Z"
        fill="#f2b98e" stroke="#26352d" strokeWidth="5" />

      {/* Shoes */}
      <path d="M65 251 Q49 254 47 265 Q48 273 91 270 L103 264 L91 253Z"
        fill="#26352d" />
      <path d="M139 252 Q129 262 137 270 Q157 276 184 264 L177 253 L158 258Z"
        fill="#26352d" />

      {/* Body */}
      <path d="M75 105 Q109 91 145 111 L158 195 Q112 217 67 194Z"
        fill="#f4c94f" stroke="#26352d" strokeWidth="5" />

      {/* Shirt detail */}
      <path d="M104 109 L111 126 L122 110" fill="none"
        stroke="#26352d" strokeWidth="4" strokeLinecap="round" />

      {/* Arms */}
      <path d="M76 119 Q49 133 48 165 L36 188"
        fill="none" stroke="#f2b98e" strokeWidth="17" strokeLinecap="round" />
      <path d="M145 120 Q169 132 174 157 L187 174"
        fill="none" stroke="#f2b98e" strokeWidth="17" strokeLinecap="round" />
      <path d="M76 119 Q49 133 48 165 L36 188"
        fill="none" stroke="#26352d" strokeWidth="5" strokeLinecap="round" />
      <path d="M145 120 Q169 132 174 157 L187 174"
        fill="none" stroke="#26352d" strokeWidth="5" strokeLinecap="round" />

      {/* Head */}
      <path d="M72 53 Q72 12 111 12 Q151 13 151 58 L144 100 Q112 126 79 98Z"
        fill="#f2b98e" stroke="#26352d" strokeWidth="5" />

      {/* Hair */}
      <path d="M72 62 Q57 22 91 9 Q131 -7 151 28 Q161 47 148 66
        L137 48 Q119 58 101 44 Q88 61 72 62Z"
        fill="#49352f" stroke="#26352d" strokeWidth="5" />

      {/* Face */}
      <ellipse cx="99" cy="70" rx="4" ry="6" fill="#26352d" />
      <ellipse cx="129" cy="70" rx="4" ry="6" fill="#26352d" />
      <path d="M103 88 Q114 98 127 87"
        fill="none" stroke="#9a5146" strokeWidth="4" strokeLinecap="round" />

      {/* Backpack strap */}
      <path d="M143 117 Q129 136 132 168"
        fill="none" stroke="#26352d" strokeWidth="5" />
    </svg>
  );
}

function CampusScene() {
  return (
    <div className="journey-scene" aria-label="Illustrated college campus">
      <div className="journey-sun" />
      <div className="journey-cloud cloud-one">☁</div>
      <div className="journey-cloud cloud-two">☁</div>

      <div className="campus-building">
        <div className="building-roof" />
        <div className="building-body">
          <div className="building-sign">CAMPUS</div>
          <div className="building-columns">
            <i /><i /><i /><i />
          </div>
          <div className="building-door" />
        </div>
      </div>

      <div className="campus-tree tree-one">
        <span /><i />
      </div>
      <div className="campus-tree tree-two">
        <span /><i />
      </div>

      <div className="campus-path" />
      <div className="journey-student journey-student-one">
        <StudentIllustration />
      </div>
      <div className="journey-student journey-student-two">
        <StudentIllustration />
      </div>

      <div className="scene-note note-one">new friends ✦</div>
      <div className="scene-note note-two">big ideas ↗</div>
      <div className="scene-ground" />
    </div>
  );
}

function Home() {
  const journeyRef = useRef(null);

  useEffect(() => {
    const section = journeyRef.current;
    if (!section) return;

    let frame = null;

    const updateJourney = () => {
      if (frame) cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const distance = rect.height + window.innerHeight;
        const progress = Math.min(
          1,
          Math.max(0, (window.innerHeight - rect.top) / distance)
        );

        section.style.setProperty(
          "--journey-progress",
          progress.toFixed(3)
        );
      });
    };

    updateJourney();
    window.addEventListener("scroll", updateJourney, { passive: true });
    window.addEventListener("resize", updateJourney);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateJourney);
      window.removeEventListener("resize", updateJourney);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const goToEvents = () => {
    window.location.href = "/events";
  };

  return (
    <main className="campulse-home">
      <section className="journey-hero" ref={journeyRef}>
        <div className="hero-copy">
          <p className="journey-kicker">
            <span className="kicker-dot" />
            YOUR CAMPUS. YOUR PEOPLE. YOUR MOMENT.
          </p>

          <h1>
            College life
            <br />
            is <span>happening.</span>
          </h1>

          <p className="journey-description">
            Find your people, discover new experiences and make
            every semester a story worth telling.
          </p>

          <div className="journey-actions">
            <button className="journey-primary" onClick={goToEvents}>
              Explore campus events <span>↗</span>
            </button>
            <a href="#campus-story" className="journey-secondary">
              Take a little tour ↓
            </a>
          </div>

          <div className="hero-handwritten">
            good things happen when you show up!
          </div>
        </div>

        <CampusScene />

        <div className="hero-bottom-note">
          <span>01 / THE CAMPUS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="campus-story" id="campus-story">
        <div className="story-heading reveal-on-scroll">
          <p className="journey-label">A LITTLE MORE CAMPUS, A LOT MORE YOU</p>
          <h2>
            There’s more to
            <br />
            college than <span>classrooms.</span>
          </h2>
          <p>
            A new club to join. A skill to learn. A stage to step onto.
            Your next favourite college memory could be one event away.
          </p>
        </div>

        <div className="story-cards">
          <article className="story-card card-yellow reveal-on-scroll">
            <span className="story-emoji">🎨</span>
            <small>01 — CREATE</small>
            <h3>Make something amazing.</h3>
            <p>Workshops, design sessions and creative communities.</p>
            <span className="card-doodle">✳</span>
          </article>

          <article className="story-card card-pink reveal-on-scroll">
            <span className="story-emoji">🏆</span>
            <small>02 — COMPETE</small>
            <h3>Give your ideas a stage.</h3>
            <p>Hackathons, competitions and challenges to try.</p>
            <span className="card-doodle">↗</span>
          </article>

          <article className="story-card card-green reveal-on-scroll">
            <span className="story-emoji">🎤</span>
            <small>03 — CONNECT</small>
            <h3>Meet your kind of people.</h3>
            <p>Fests, talks, clubs and moments worth sharing.</p>
            <span className="card-doodle">✦</span>
          </article>
        </div>
      </section>

      <section className="event-invitation">
        <div className="invitation-copy reveal-on-scroll">
          <p className="journey-label">YOUR NEXT CAMPUS STORY</p>
          <h2>
            Don’t just hear
            <br />
            about it <span>later.</span>
          </h2>
          <p>
            Discover what’s coming up, find an event that feels like you
            and save your spot in a few clicks.
          </p>
          <button className="journey-primary" onClick={goToEvents}>
            Find your next event <span>↗</span>
          </button>
        </div>

        <div className="invitation-art reveal-on-scroll">
          <div className="ticket-shape">
            <span className="ticket-star">✳</span>
            <small>YOUR CAMPUS PASS</small>
            <strong>YOU’RE<br />INVITED!</strong>
            <span className="ticket-bottom">GOOD TIMES AHEAD · CAMPULSE</span>
          </div>
          <div className="ticket-spark spark-a">✦</div>
          <div className="ticket-spark spark-b">✳</div>
          <div className="ticket-caption">bring a friend :)</div>
        </div>
      </section>

      <section className="journey-final">
        <p className="journey-label">THE GOOD PART STARTS HERE</p>
        <h2>
          Your campus is
          <br />
          full of <span>possibilities.</span>
        </h2>
        <button className="journey-primary" onClick={goToEvents}>
          Let’s go explore <span>↗</span>
        </button>
        <div className="final-doodle">✿</div>
      </section>

      <footer className="journey-footer">
        <strong>CAMPULSE<span>✳</span></strong>
        <p>Discover. Register. Participate.</p>
        <a href="/events">Explore events ↗</a>
      </footer>
    </main>
  );
}

export default Home;
