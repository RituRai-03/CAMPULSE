
import { useEffect, useMemo, useRef, useState } from "react";

function StudentCharacter({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 230"
      role="img"
      aria-label="Cartoon student exploring campus events"
    >
      <ellipse cx="90" cy="218" rx="47" ry="7" fill="#26352d" opacity=".13" />

      {/* Backpack */}
      <path d="M119 91 Q151 88 151 128 L146 174 L116 169 L109 119Z"
        fill="#df765c" stroke="#26352d" strokeWidth="4" />

      {/* Legs */}
      <path d="M69 158 L63 197 L52 211 L80 213 L91 170Z"
        fill="#f0b58b" stroke="#26352d" strokeWidth="4" />
      <path d="M99 159 L112 196 L129 207 L122 216 L95 210 L82 172Z"
        fill="#f0b58b" stroke="#26352d" strokeWidth="4" />

      {/* Shoes */}
      <path d="M50 204 Q39 209 42 218 L83 218 L83 210 L67 203Z"
        fill="#26352d" />
      <path d="M112 205 Q126 201 137 211 L137 219 L101 219 L99 212Z"
        fill="#26352d" />

      {/* Body */}
      <path d="M64 86 Q90 76 119 91 L129 163 Q94 177 57 162Z"
        fill="#f4c94f" stroke="#26352d" strokeWidth="4" />
      <path d="M87 91 L94 111 L105 92"
        fill="none" stroke="#26352d" strokeWidth="3" />

      {/* Arms */}
      <path d="M65 99 Q42 111 39 140 L25 151"
        fill="none" stroke="#f0b58b" strokeWidth="13" strokeLinecap="round" />
      <path d="M119 101 Q143 110 151 132 L159 143"
        fill="none" stroke="#f0b58b" strokeWidth="13" strokeLinecap="round" />
      <path d="M65 99 Q42 111 39 140 L25 151"
        fill="none" stroke="#26352d" strokeWidth="4" strokeLinecap="round" />
      <path d="M119 101 Q143 110 151 132 L159 143"
        fill="none" stroke="#26352d" strokeWidth="4" strokeLinecap="round" />

      {/* Head */}
      <path d="M59 43 Q59 10 91 10 Q127 10 128 49 L120 81 Q92 106 66 80Z"
        fill="#f0b58b" stroke="#26352d" strokeWidth="4" />

      {/* Hair */}
      <path d="M59 48 Q48 16 77 6 Q112 -5 128 25 Q135 39 126 54
        L115 38 Q95 48 81 34 Q70 51 59 48Z"
        fill="#49352f" stroke="#26352d" strokeWidth="4" />

      {/* Face */}
      <ellipse cx="81" cy="55" rx="3.5" ry="5" fill="#26352d" />
      <ellipse cx="108" cy="55" rx="3.5" ry="5" fill="#26352d" />
      <path d="M84 72 Q96 81 108 71"
        fill="none" stroke="#9a5146" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function EventDoodle({ type }) {
  if (type === "Technical") {
    return <span className="event-doodle doodle-tech">⌘</span>;
  }

  if (type === "Workshop") {
    return <span className="event-doodle doodle-workshop">✎</span>;
  }

  if (type === "Competition") {
    return <span className="event-doodle doodle-competition">🏆</span>;
  }

  if (type === "Cultural") {
    return <span className="event-doodle doodle-cultural">♫</span>;
  }

  return <span className="event-doodle">✳</span>;
}

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pageRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/events")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        return response.json();
      })
      .then((data) => {
        if (isMounted) {
          setEvents(Array.isArray(data) ? data : []);
        }
      })
      .catch((fetchError) => {
        console.error("Error fetching events:", fetchError);

        if (isMounted) {
          setError(
            "Unable to load events. Please make sure the CAMPULSE server is running."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const eventName = String(event.name || "");
      const eventDescription = String(event.description || "");

      const matchesSearch =
        `${eventName} ${eventDescription}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || event.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [events, search, category]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const revealElements = page.querySelectorAll(".events-reveal");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("events-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("events-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [filteredEvents, loading, error]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    let frameId;

    const updateScrollJourney = () => {
      if (frameId) cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const rect = page.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const progress = Math.min(
          1,
          Math.max(0, (window.innerHeight - rect.top) / total)
        );

        page.style.setProperty("--events-progress", progress.toFixed(3));
      });
    };

    updateScrollJourney();
    window.addEventListener("scroll", updateScrollJourney, { passive: true });
    window.addEventListener("resize", updateScrollJourney);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateScrollJourney);
      window.removeEventListener("resize", updateScrollJourney);
    };
  }, []);

  const categories = [
    "All",
    "Technical",
    "Workshop",
    "Competition",
    "Cultural",
  ];

  return (
    <main className="campulse-events" ref={pageRef}>
      <section className="events-hero">
        <div className="events-hero-copy">
          <p className="events-eyebrow">
            <span /> THE CAMPUS NOTICEBOARD
          </p>

          <h1>
            Something
            <br />
            <span>is happening.</span>
          </h1>

          <p className="events-hero-description">
            New experiences, new people and stories waiting to happen.
            Find the event that feels like you.
          </p>

          <a href="#discover-events" className="events-scroll-link">
            Explore what's on <span>↓</span>
          </a>

          <div className="events-hand-note">
            your next memory starts here ✳
          </div>
        </div>

        <div className="events-hero-art">
          <div className="events-art-sun" />
          <div className="events-art-cloud cloud-left">☁</div>
          <div className="events-art-cloud cloud-right">☁</div>

          <div className="events-noticeboard">
            <div className="noticeboard-title">HEY, STUDENTS!</div>

            <div className="notice-poster poster-one">
              <span>IDEAS</span>
              <strong>THINK<br />BIG.</strong>
              <small>MAKE IT HAPPEN</small>
            </div>

            <div className="notice-poster poster-two">
              <span>COMING UP</span>
              <strong>GOOD<br />VIBES.</strong>
              <small>SEE YOU THERE!</small>
            </div>

            <div className="noticeboard-pin">✳</div>
          </div>

          <div
            className="events-walking-student student-left"
            aria-hidden="true"
          >
            <StudentCharacter />
          </div>

          <div
            className="events-walking-student student-right"
            aria-hidden="true"
          >
            <StudentCharacter />
          </div>

          <div className="events-floating-note note-left">join us! ↗</div>
          <div className="events-floating-note note-right">new adventures ✦</div>
          <div className="events-art-ground" />
        </div>

        <div className="events-hero-footer">
          <span>01 / DISCOVER</span>
          <span>SCROLL TO FIND YOUR THING ↓</span>
        </div>
      </section>

      <section className="events-discover" id="discover-events">
        <div className="events-section-heading events-reveal">
          <p className="events-section-label">THE CAMPUS IS CALLING</p>
          <h2>
            Pick your
            <br />
            <span>kind of fun.</span>
          </h2>
          <p>
            From building cool things to cheering in the crowd,
            there's a place for everyone.
          </p>
        </div>

        <div className="events-category-strip events-reveal">
          {categories.map((item, index) => (
            <button
              type="button"
              key={item}
              className={`events-category-chip ${
                category === item ? "active" : ""
              }`}
              onClick={() => setCategory(item)}
              style={{ "--chip-index": index }}
            >
              {item === "All" && "✳ "}
              {item === "Technical" && "⌘ "}
              {item === "Workshop" && "✎ "}
              {item === "Competition" && "🏆 "}
              {item === "Cultural" && "♫ "}
              {item}
            </button>
          ))}
        </div>

        <div className="events-search-wrap events-reveal">
          <span className="events-search-icon">⌕</span>
          <input
            type="search"
            placeholder="Search events, ideas, experiences..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search events"
          />
          {search && (
            <button
              type="button"
              className="events-clear-search"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="events-results-heading">
          <div>
            <p className="events-section-label">YOUR CAMPUS LINE-UP</p>
            <h2>
              {category === "All" ? "All the good stuff." : `${category} events.`}
            </h2>
          </div>

          <span className="events-count">
            {loading ? "..." : `${filteredEvents.length} EVENTS`}
          </span>
        </div>

        {loading ? (
          <div className="events-state events-reveal">
            <div className="events-loader-character">
              <StudentCharacter />
            </div>
            <p className="events-section-label">HOLD ON A SECOND</p>
            <h3>We're checking the noticeboard...</h3>
            <div className="events-loading-line">
              <span />
            </div>
          </div>
        ) : error ? (
          <div className="events-state events-error events-reveal">
            <span className="events-state-emoji">☹</span>
            <p className="events-section-label">CONNECTION TROUBLE</p>
            <h3>{error}</h3>
            <button
              type="button"
              className="events-retry-button"
              onClick={() => window.location.reload()}
            >
              Try again ↗
            </button>
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="events-grid">
            {filteredEvents.map((event, index) => {
              const isFull = Number(event.registered) >= Number(event.capacity);

              return (
                <article
                  className={`events-discovery-card events-reveal card-tone-${index % 4}`}
                  key={event.id}
                  style={{ "--card-index": index }}
                >
                  <div className="events-card-art">
                    <span className="events-card-number">
                      EVENT / {String(index + 1).padStart(2, "0")}
                    </span>
                    <EventDoodle type={event.category} />
                    <div className="events-card-sticker">
                      {event.category || "CAMPUS"}
                    </div>
                  </div>

                  <div className="events-card-content">
                    <div className="events-card-meta">
                      <span>{event.category}</span>
                      <span>{event.date}</span>
                    </div>

                    <h3>{event.name}</h3>
                    <p className="events-card-description">
                      {event.description}
                    </p>

                    <div className="events-card-info">
                      <span>◷ {event.time}</span>
                      <span>⌖ {event.venue}</span>
                    </div>

                    <div className="events-card-bottom">
                      <div className="events-capacity">
                        <strong>
                          {event.registered ?? 0}/{event.capacity ?? "—"}
                        </strong>
                        <span>{isFull ? "Fully booked" : "registered"}</span>
                      </div>

                      <button
                        type="button"
                        disabled={isFull}
                        onClick={() => {
                          if (!isFull) {
                            window.location.href = `/event?id=${event.id}`;
                          }
                        }}
                      >
                        {isFull ? "Event full" : "Explore event ↗"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="events-state events-empty events-reveal">
            <span className="events-state-emoji">🔎</span>
            <p className="events-section-label">NOT ON THE NOTICEBOARD</p>
            <h3>Nothing matches your search just yet.</h3>
            <p>Try another keyword or explore all categories.</p>
            <button
              type="button"
              className="events-retry-button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Show all events ↗
            </button>
          </div>
        )}
      </section>

      <section className="events-bottom-banner">
        <div className="events-banner-copy events-reveal">
          <p className="events-section-label">DON'T MISS YOUR MOMENT</p>
          <h2>
            Your people
            <br />
            are <span>out there.</span>
          </h2>
          <p>
            Find something you love, bring a friend and make your campus
            days count.
          </p>
          <a href="#discover-events" className="events-banner-button">
            Find an event <span>↗</span>
          </a>
        </div>

        <div className="events-banner-art">
          <div className="events-banner-star star-one">✳</div>
          <div className="events-banner-star star-two">✦</div>
          <div className="events-banner-student">
            <StudentCharacter />
          </div>
          <div className="events-banner-caption">see you there!</div>
        </div>
      </section>
    </main>
  );
}

export default Events;
