
import { useEffect, useRef, useState } from "react";

function EventDetails() {
  const eventId = Number(
    new URLSearchParams(window.location.search).get("id")
  );

  const pageRef = useRef(null);

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("campulseUser") || "null");
  } catch {
    user = null;
  }

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    collegeYear: user?.collegeYear || "",
    phone: "",
  });

  // Load event details
  useEffect(() => {
    let active = true;

    fetch("/api/events")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch event");
        return response.json().catch(() => {
       throw new Error("Invalid server response");
       });
      })
      .then((data) => {
        if (!active) return;

        const selectedEvent = data.find(
          (item) => Number(item.id) === eventId
        );

        setEvent(selectedEvent || null);
      })
      .catch((err) => {
        console.error("Error fetching event:", err);
        if (active) setError("Unable to load this event. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [eventId]);

  // Scroll-linked illustration movement
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const updateScroll = () => {
      const rect = page.getBoundingClientRect();
      const scrollable = Math.max(
        1,
        page.offsetHeight - window.innerHeight
      );
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / scrollable)
      );

      page.style.setProperty("--detail-progress", progress);
      page.style.setProperty(
        "--detail-shift",
        `${progress * 110}px`
      );
      page.style.setProperty(
        "--detail-shift-reverse",
        `${progress * -75}px`
      );
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [event]);

  const registered = Number(event?.registered || 0);
  const capacity = Number(event?.capacity || 0);
  const isFull = capacity > 0 && registered >= capacity;
  const seatsLeft = capacity > 0 ? Math.max(0, capacity - registered) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!event || isFull) {
      setError("This event is full. Registration is no longer available.");
      setShowForm(false);
      return;
    }

    if (!user) {
      window.location.href = "/login";
      return;
    }

    if (user.role !== "student") {
      setError("Only student accounts can register for events.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          eventId: event.id,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setEvent((previous) => ({
        ...previous,
        registered: Number(previous.registered || 0) + 1,
      }));

      setSubmitted(true);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to register. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="event-details-page detail-loading">
        <div className="detail-loader" />
        <p>Getting the campus ready...</p>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="event-details-page detail-not-found">
        <span className="detail-eyebrow">OOPS! WRONG TURN</span>
        <h1>We couldn't find this event.</h1>
        <p>{error || "This event may have been removed or the link is incorrect."}</p>
        <button className="detail-button" onClick={() => {
          window.location.href = "/events";
        }}>
          Back to events ↗
        </button>
      </main>
    );
  }

  const parsedDate = new Date(event.date);

const day = Number.isNaN(parsedDate.getTime())
  ? "—"
  : String(parsedDate.getDate()).padStart(2, "0");

const month = Number.isNaN(parsedDate.getTime())
  ? "CAMPUS"
  : parsedDate
      .toLocaleString("en-US", { month: "short" })
      .toUpperCase();

  return (
    <main className="event-details-page campulse-detail" ref={pageRef}>
      <div className="detail-grain" />

      {/* HERO */}
      <section className="detail-hero">
        <div className="detail-hero-copy">
          <a className="detail-back-link" href="/events">
            <span>←</span> ALL CAMPUS EVENTS
          </a>

          <div className="detail-category-pill">
            <span className="detail-live-dot" />
            {event.category}
          </div>

          <h1>{event.name}<span className="detail-title-dot">.</span></h1>

          <p className="detail-description">{event.description}</p>

          <div className="detail-hero-actions">
            <button
              className="detail-button"
              disabled={isFull}
              onClick={() => {
                if (isFull) return;

                if (!user) {
                  window.location.href = "/login";
                  return;
                }

                if (user.role !== "student") {
                  setError("Only student accounts can register for events.");
                  return;
                }

                setError("");
                setShowForm(true);
                document.getElementById("detail-registration")?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
            >
              {isFull ? "EVENT FULL" : "Save my spot ↗"}
            </button>

            <span className="detail-seat-note">
              {isFull
                ? "No seats remaining"
                : seatsLeft !== null
                  ? `${seatsLeft} seats remaining`
                  : "Registration open"}
            </span>
          </div>
        </div>

        <div className="detail-illustration">
          <div className="detail-sun" />
          <div className="detail-cloud detail-cloud-one" />
          <div className="detail-cloud detail-cloud-two" />

          <div className="detail-date-sticker">
            <span>{month}</span>
            <strong>{day}</strong>
            <small>MARK YOUR CALENDAR</small>
          </div>

          <div className="detail-character">
            <svg viewBox="0 0 300 330" role="img" aria-label="Cartoon student holding an event ticket">
              <ellipse cx="150" cy="310" rx="91" ry="12" fill="#d9d2bd" />
              <path d="M79 181 Q80 134 150 133 Q220 134 221 181 L237 294 Q239 306 224 306 L76 306 Q61 306 63 294Z" fill="#466c59" />
              <path d="M111 151 Q150 174 189 151 L181 211 Q150 231 119 211Z" fill="#f3e8d2" />
              <path d="M119 208 L150 244 L181 208 L192 306 L108 306Z" fill="#f5eee0" />
              <path d="M117 143 Q150 160 183 143 L175 126 L125 126Z" fill="#e8b28c" />
              <ellipse cx="150" cy="92" rx="61" ry="70" fill="#bd805c" />
              <path d="M89 89 Q78 24 146 20 Q217 18 213 91 Q197 59 175 55 Q141 83 93 65Z" fill="#292d29" />
              <path d="M95 92 Q82 42 117 37 Q106 60 111 74Z" fill="#292d29" />
              <path d="M184 47 Q218 55 210 101 L198 87Z" fill="#292d29" />
              <ellipse cx="128" cy="94" rx="5" ry="7" fill="#292d29" />
              <ellipse cx="174" cy="94" rx="5" ry="7" fill="#292d29" />
              <path d="M139 119 Q151 128 164 118" stroke="#713f34" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M91 183 Q47 179 44 225 L38 263 Q35 279 51 280 Q65 280 68 264 L87 224Z" fill="#bd805c" />
              <path d="M209 183 Q249 177 258 216 L266 251 Q269 269 253 273 Q238 275 234 257 L216 224Z" fill="#bd805c" />
              <g transform="rotate(-9 244 205)">
                <rect x="220" y="178" width="63" height="47" rx="7" fill="#e9c46a" stroke="#292d29" strokeWidth="3" />
                <path d="M231 193 H271 M231 204 H260" stroke="#292d29" strokeWidth="3" strokeLinecap="round" />
              </g>
              <path d="M111 305 L107 322 L142 322 L147 305 M155 305 L160 322 L195 322 L189 305" fill="#292d29" />
            </svg>
          </div>

          <div className="detail-floating-note">
            <span>✳</span>
            GOOD THINGS HAPPEN HERE
          </div>
        </div>
      </section>

      {/* EVENT DETAILS */}
      <section className="detail-info-section">
        <div className="detail-section-heading">
          <span className="detail-eyebrow">THE PLAN</span>
          <h2>Here's the <em>where & when.</em></h2>
        </div>

        <div className="detail-info-grid">
          <article className="detail-info-card">
            <span className="detail-info-icon">◷</span>
            <small>DATE & TIME</small>
            <strong>{event.date}</strong>
            <p>{event.time}</p>
          </article>

          <article className="detail-info-card">
            <span className="detail-info-icon">⌖</span>
            <small>MEET US AT</small>
            <strong>{event.venue}</strong>
            <p>Find your way to the fun.</p>
          </article>

          <article className="detail-info-card detail-capacity-card">
            <span className="detail-info-icon">♧</span>
            <small>THE CROWD</small>
            <strong>
  {registered} / {capacity > 0 ? capacity : "Unlimited"}
</strong>
            <p>{isFull ? "All spots are taken" : "Students registered"}</p>
            {capacity > 0 && (
              <div className="detail-capacity-track">
                <span style={{ width: `${Math.min(100, (registered / capacity) * 100)}%` }} />
              </div>
            )}
          </article>
        </div>
      </section>

      {/* REGISTRATION */}
      {!submitted && (
        <section className="detail-registration-section" id="detail-registration">
          <div className="detail-registration-art">
            <span className="detail-eyebrow">YOUR NEXT CAMPUS MEMORY</span>
            <h2>{isFull ? "Looks like we're all booked." : "Don't just hear about it. Be there."}</h2>
            <p>
              {isFull
                ? "This event has reached its capacity. Keep exploring for your next campus experience."
                : "A new experience, new people, and a story to tell. Your campus adventure starts here."}
            </p>
            <div className="detail-doodle-star">✳</div>
            <div className="detail-ticket-doodle">ADMIT<br /><strong>ONE</strong></div>
          </div>

          <div className="detail-form-panel">
            {!showForm ? (
              <>
                <span className="detail-eyebrow">REGISTRATION DESK</span>
                <h3>{isFull ? "Registration closed" : "Count me in!"}</h3>
                <p>
                  {isFull
                    ? "All available seats have been reserved."
                    : "Ready to make this one part of your college story?"}
                </p>

                <button
                  className="detail-button detail-button-wide"
                  disabled={isFull}
                  onClick={() => {
                    if (!user) {
                      window.location.href = "/login";
                      return;
                    }

                    if (user.role !== "student") {
                      setError("Only student accounts can register for events.");
                      return;
                    }

                    setError("");
                    setShowForm(true);
                  }}
                >
                  {isFull ? "EVENT FULL" : "Register for this event →"}
                </button>
                {error && <p className="detail-error">{error}</p>}
                <small className="detail-form-footnote">✳ Your campus adventure awaits.</small>
              </>
            ) : (
              <>
                <span className="detail-eyebrow">ONE LAST THING</span>
                <h3>Save your seat.</h3>
                <p>Check your details and add your phone number.</p>

                <form className="detail-form" onSubmit={handleSubmit}>
                  <label>
                    FULL NAME
                    <input value={formData.name} readOnly />
                  </label>

                  <label>
                    EMAIL ADDRESS
                    <input type="email" value={formData.email} readOnly />
                  </label>

                  <label>
                    COLLEGE / YEAR
                    <input value={formData.collegeYear} readOnly />
                  </label>

                  <label>
                    PHONE NUMBER
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((previous) => ({
                          ...previous,
                          phone: e.target.value,
                        }))
                      }
                      required
                    />
                  </label>

                  {error && <p className="detail-error">{error}</p>}

                  <button
                    type="submit"
                    className="detail-button detail-button-wide"
                    disabled={submitting || isFull}
                  >
                    {submitting ? "Reserving your spot..." : "Confirm my spot ↗"}
                  </button>

                  <button
                    type="button"
                    className="detail-cancel-button"
                    onClick={() => {
                      setShowForm(false);
                      setError("");
                    }}
                  >
                    Go back
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      )}

      {/* SUCCESS TICKET */}
      {submitted && (
        <section className="detail-success">
          <div className="detail-success-icon">✓</div>
          <span className="detail-eyebrow">YOU'RE ON THE LIST</span>
          <h2>You're officially <em>in!</em></h2>
          <p>Your spot for <strong>{event.name}</strong> has been reserved.</p>

          <div className="detail-confirmation-ticket">
            <div className="detail-ticket-top">
              <span>CAMPULSE</span>
              <span>ADMIT ONE ✳</span>
            </div>
            <h3>{event.name}</h3>
            <div className="detail-ticket-details">
              <div><small>DATE & TIME</small><strong>{event.date} · {event.time}</strong></div>
              <div><small>VENUE</small><strong>{event.venue}</strong></div>
              <div><small>NAME</small><strong>{formData.name}</strong></div>
            </div>
            <div className="detail-ticket-bottom">SEE YOU THERE. DON'T BE LATE!</div>
          </div>

          <button
            className="detail-button"
            onClick={() => {
              window.location.href = "/my-registrations";
            }}
          >
            View my registrations ↗
          </button>
        </section>
      )}

      {/* FOOTER STRIP */}
      <div className="detail-bottom-strip">
        <span>MAKE IT COUNT.</span>
        <span>MEET. MAKE. MEMORIES.</span>
        <span>CAMPULSE ✳</span>
      </div>
    </main>
  );
}

export default EventDetails;
