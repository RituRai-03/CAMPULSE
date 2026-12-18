
import { useEffect, useState } from "react";

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("campulseUser") || "null"
  );

  // Load registrations and events
  useEffect(() => {
    const loadData = async () => {
      try {
        const [registrationsResponse, eventsResponse] =
          await Promise.all([
            fetch("/api/registrations"),
            fetch("/api/events"),
          ]);

        if (!registrationsResponse.ok || !eventsResponse.ok) {
          throw new Error("Failed to load your registrations.");
        }

        const registrationsData = await registrationsResponse.json();
        const eventsData = await eventsResponse.json();

        setRegistrations(
          Array.isArray(registrationsData) ? registrationsData : []
        );

        setEvents(
          Array.isArray(eventsData) ? eventsData : []
        );
      } catch (error) {
        console.error("Error loading registrations:", error);
        setLoadError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter current user's registrations
  const myRegistrations = registrations.filter(
    (registration) =>
      registration.email?.toLowerCase() ===
      user?.email?.toLowerCase()
  );

  // Find event using its ID
  const getEvent = (eventId) => {
  return events.find(
    (event) => String(event.id) === String(eventId)
  );
};

  // Loading screen
  if (loading) {
    return (
      <main className="camp-passbook-page">
        <div className="passbook-loading">
          <div className="passbook-spinner"></div>
          <p>Collecting your campus memories...</p>
        </div>
      </main>
    );
  }

  const visibleRegistrations = myRegistrations.filter(
    (registration) => getEvent(registration.eventId)
  );

  return (
    <main className="camp-passbook-page">

      {/* Decorative background */}
      <div className="passbook-decoration passbook-decoration-one">
        ✳
      </div>
      <div className="passbook-decoration passbook-decoration-two">
        ✦
      </div>

      {/* HEADER */}
      <section className="passbook-header">
        <div className="passbook-header-text">
          <span className="passbook-eyebrow">
            <span></span>
            YOUR CAMPUS ACCOUNT
          </span>

          <h1>
            Your event
            <br />
            <em>passbook.</em>
          </h1>

          <p>
            Every event you join becomes a memory.
            Here's your little collection of campus experiences.
          </p>

          <button
            className="passbook-explore-btn"
            onClick={() => {
              window.location.href = "/events";
            }}
          >
            Discover more events <span>→</span>
          </button>
        </div>

        <div className="passbook-hero-art">
          <div className="passbook-art-circle"></div>

          <div className="passbook-art-ticket">
            <span className="art-ticket-star">✳</span>
            <span className="art-ticket-label">YOUR CAMPUS</span>
            <strong>ADMIT<br />ONE</strong>
            <span className="art-ticket-bottom">GOOD TIMES AHEAD</span>
          </div>

          <div className="passbook-art-sticker">
            <span>✦</span>
            <strong>Make<br />memories!</strong>
          </div>

          <div className="passbook-art-sparkle">✳</div>
        </div>
      </section>

      {/* SUMMARY */}
      <section className="passbook-summary">
        <div>
          <span className="passbook-summary-number">
            {myRegistrations.length.toString().padStart(2, "0")}
          </span>
          <span className="passbook-summary-label">
            TOTAL REGISTRATIONS
          </span>
        </div>

        <div className="passbook-summary-divider"></div>

        <div>
          <span className="passbook-summary-number">
            {visibleRegistrations.length.toString().padStart(2, "0")}
          </span>
          <span className="passbook-summary-label">
            EVENT PASSES AVAILABLE
          </span>
        </div>

        <div className="passbook-summary-note">
          <span>✦</span>
          YOUR CAMPUS JOURNEY
        </div>
      </section>

      {/* ERROR */}
      {loadError && (
        <section className="passbook-message passbook-error">
          <strong>We couldn't load your passbook.</strong>
          <p>{loadError}</p>
          <button onClick={() => window.location.reload()}>
            Try again →
          </button>
        </section>
      )}

      {/* EMPTY STATE */}
      {!loadError && visibleRegistrations.length === 0 && (
        <section className="passbook-empty">
          <div className="empty-ticket-art">
            <span>✳</span>
            <strong>ADMIT<br />ONE</strong>
            <small>YOUR NEXT MEMORY</small>
          </div>

          <span className="passbook-eyebrow">
            THE FIRST PAGE IS WAITING
          </span>

          <h2>No event passes yet.</h2>

          <p>
            Your next favourite campus experience could be
            just around the corner. Find an event and join in!
          </p>

          <button
            className="passbook-explore-btn"
            onClick={() => {
              window.location.href = "/events";
            }}
          >
            Explore campus events →
          </button>
        </section>
      )}

      {/* EVENT PASSES */}
      {!loadError && visibleRegistrations.length > 0 && (
        <section className="passbook-events">
          <div className="passbook-section-heading">
            <div>
              <span className="passbook-eyebrow">
                YOUR COLLECTION
              </span>
              <h2>Collected passes<span>.</span></h2>
            </div>

            <span className="passbook-count">
              {visibleRegistrations.length}{" "}
              {visibleRegistrations.length === 1 ? "PASS" : "PASSES"}
            </span>
          </div>

          <div className="passbook-ticket-grid">
            {visibleRegistrations.map((registration, index) => {
              const event = getEvent(registration.eventId);

              return (
                <article
                  className="passbook-ticket"
                  key={registration.id}
                  style={{ "--ticket-index": index }}
                >
                  <div className="ticket-top">
                    <div className="ticket-top-left">
                      <span className="ticket-brand">
                        CAMPULSE <span>✳</span>
                      </span>
                      <span className="ticket-category">
                        {event.category || "CAMPUS EVENT"}
                      </span>
                    </div>

                    <span className="ticket-number">
                      NO. {String(index + 1).padStart(3, "0")}
                    </span>
                  </div>

                  <div className="ticket-content">
                    <h3>{event.name}</h3>

                    <p className="ticket-description">
                      {event.description || "A campus experience awaits you."}
                    </p>
                  </div>

                  <div className="ticket-details">
                    <div>
                      <span>DATE</span>
                      <strong>{event.date || "TBA"}</strong>
                    </div>

                    <div>
                      <span>TIME</span>
                      <strong>{event.time || "TBA"}</strong>
                    </div>

                    <div className="ticket-venue">
                      <span>VENUE</span>
                      <strong>{event.venue || "TBA"}</strong>
                    </div>
                  </div>

                  <div className="ticket-perforation">
                    <span></span>
                  </div>

                  <div className="ticket-bottom">
                    <div className="ticket-confirmation">
                      <span className="ticket-check">✓</span>
                      <div>
                        <strong>REGISTERED</strong>
                        <small>YOUR SPOT IS CONFIRMED</small>
                      </div>
                    </div>

                    <div className="ticket-barcode" aria-hidden="true">
                      {Array.from({ length: 18 }).map((_, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${18 + ((i * 13) % 18)}px`,
                          }}
                        ></span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <section className="passbook-footer">
        <span>✳</span>
        <p>More events. More stories. More CAMPULSE.</p>
        <span>✳</span>
      </section>
    </main>
  );
}

export default MyRegistrations;
