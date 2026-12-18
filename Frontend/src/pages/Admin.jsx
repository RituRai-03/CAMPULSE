
import { useEffect, useState } from "react";

function AdminIllustration() {
  return (
    <svg
      viewBox="0 0 380 300"
      className="admin-illustration"
      role="img"
      aria-label="Illustration of a student organizing campus events"
    >
      <ellipse cx="190" cy="275" rx="145" ry="13" fill="#e7d9bd" />
      <circle cx="190" cy="145" r="120" fill="#f3dfa7" />

      {/* Decorative stars */}
      <path d="M62 60 L69 75 L84 82 L69 89 L62 104 L55 89 L40 82 L55 75Z" fill="#d87852" />
      <path d="M310 65 L316 78 L329 84 L316 90 L310 103 L304 90 L291 84 L304 78Z" fill="#426b55" />
      <circle cx="320" cy="205" r="7" fill="#d87852" />

      {/* Desk */}
      <path d="M62 230 H315 L300 250 H77Z" fill="#bd8d58" stroke="#493b2d" strokeWidth="4" />
      <path d="M85 248 L80 275 M290 248 L296 275" stroke="#493b2d" strokeWidth="7" strokeLinecap="round" />

      {/* Laptop */}
      <rect x="235" y="160" width="65" height="48" rx="5" fill="#426b55" stroke="#293c30" strokeWidth="4" />
      <path d="M226 210 H306 L298 218 H235Z" fill="#d9d4c7" stroke="#293c30" strokeWidth="3" />
      <path d="M245 172 H289 V198 H245Z" fill="#e9f0df" />
      <path d="M252 182 H281 M252 189 H274" stroke="#789178" strokeWidth="3" strokeLinecap="round" />

      {/* Student body */}
      <path d="M116 166 Q120 130 155 130 H210 Q240 140 240 190 L230 232 H105Z" fill="#d87852" stroke="#293c30" strokeWidth="4" />
      <path d="M153 143 L176 170 L200 143" fill="none" stroke="#fff0d0" strokeWidth="4" />

      {/* Neck */}
      <rect x="157" y="105" width="38" height="36" rx="14" fill="#c98259" />

      {/* Face */}
      <ellipse cx="176" cy="84" rx="49" ry="53" fill="#d9956d" stroke="#293c30" strokeWidth="4" />

      {/* Hair */}
      <path d="M128 81 Q120 31 174 28 Q222 26 226 78 Q202 56 187 58 Q160 74 137 60Z" fill="#44352d" stroke="#293c30" strokeWidth="4" />
      <path d="M130 77 Q119 100 133 116" fill="none" stroke="#44352d" strokeWidth="12" strokeLinecap="round" />

      {/* Face */}
      <ellipse cx="160" cy="87" rx="4" ry="6" fill="#292622" />
      <ellipse cx="193" cy="87" rx="4" ry="6" fill="#292622" />
      <path d="M163 108 Q176 119 190 108" fill="none" stroke="#743d35" strokeWidth="3" strokeLinecap="round" />
      <circle cx="147" cy="100" r="6" fill="#e9a08b" opacity=".6" />
      <circle cx="205" cy="100" r="6" fill="#e9a08b" opacity=".6" />

      {/* Arm */}
      <path d="M218 160 Q246 178 254 205" fill="none" stroke="#d9956d" strokeWidth="16" strokeLinecap="round" />
      <circle cx="254" cy="207" r="9" fill="#d9956d" />

      {/* Clipboard */}
      <g transform="rotate(-9 88 174)">
        <rect x="48" y="132" width="73" height="98" rx="6" fill="#fffdf4" stroke="#293c30" strokeWidth="4" />
        <rect x="69" y="125" width="31" height="13" rx="4" fill="#426b55" />
        <path d="M61 157 L66 162 L74 152 M82 158 H108 M61 181 L66 186 L74 176 M82 182 H108 M61 205 L66 210 L74 200" fill="none" stroke="#426b55" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Plant */}
      <path d="M324 230 Q317 207 329 188 Q343 207 337 230Z" fill="#78916a" />
      <path d="M328 230 Q348 206 358 214 Q352 231 328 230Z" fill="#557b59" />
      <path d="M320 229 H350 L346 252 H324Z" fill="#d87852" stroke="#493b2d" strokeWidth="3" />
    </svg>
  );
}

function Admin() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const [eventForm, setEventForm] = useState({
    name: "",
    category: "Technical",
    date: "",
    time: "",
    venue: "Raman Block",
    description: "",
    capacity: "",
  });

  // Load events
  const loadEvents = async () => {
    try {
      const response = await fetch("/api/events");

      if (!response.ok) {
        throw new Error("Failed to fetch events");
      }

      const data = await response.json();
      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  // Load registrations
  const loadRegistrations = async () => {
    try {
      const response = await fetch("/api/registrations");

      if (!response.ok) {
        throw new Error("Failed to fetch registrations");
      }

      const data = await response.json();
      setRegistrations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching registrations:", error);
    }
  };

  useEffect(() => {
    loadEvents();
    loadRegistrations();
  }, []);

  // Reset form
  const resetEventForm = () => {
    setEventForm({
      name: "",
      category: "Technical",
      date: "",
      time: "",
      venue: "Raman Block",
      description: "",
      capacity: "",
    });

    setEditingEvent(null);
  };

  // Update form field
  const updateField = (field, value) => {
    setEventForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Add or update event
  const handleEventSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = editingEvent
        ? `/api/events/${editingEvent.id}`
        : "/api/events";

      const method = editingEvent ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventForm),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (editingEvent
              ? "Failed to update event"
              : "Failed to create event")
        );
      }

      alert(
        editingEvent
          ? "Event updated successfully."
          : "Event created successfully."
      );

      resetEventForm();
      setShowEventForm(false);
      await loadEvents();
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit event
  const handleEditEvent = (event) => {
    setEditingEvent(event);

    setEventForm({
      name: event.name || "",
      category: event.category || "Technical",
      date: event.date || "",
      time: event.time || "",
      venue: event.venue || "Raman Block",
      description: event.description || "",
      capacity: event.capacity ?? "",
    });

    setShowEventForm(true);

    window.scrollTo({
      top: 350,
      behavior: "smooth",
    });
  };

  // Delete event
  const handleDeleteEvent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/events/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete event");
      }

      alert("Event deleted successfully.");

      await Promise.all([
        loadEvents(),
        loadRegistrations(),
      ]);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // Find event
  const getEvent = (eventId) =>
    events.find((event) => event.id === eventId);

  // Search registrations
  const searchText = search.trim().toLowerCase();

  const filteredRegistrations = registrations.filter((student) => {
    const eventName = getEvent(student.eventId)?.name || "";

    return (
      (student.name || "").toLowerCase().includes(searchText) ||
      (student.email || "").toLowerCase().includes(searchText) ||
      eventName.toLowerCase().includes(searchText)
    );
  });

  // Upcoming events
  const upcomingEvents = events.filter((event) => {
    const eventDate = new Date(event.date);

    if (Number.isNaN(eventDate.getTime())) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return eventDate >= today;
  });

  const totalCapacity = events.reduce(
    (total, event) => total + (Number(event.capacity) || 0),
    0
  );

  const totalRegistered = events.reduce(
    (total, event) => total + (Number(event.registered) || 0),
    0
  );

  return (
    <main className="camp-admin-page">

      {/* HERO */}
      <section className="camp-admin-hero">
        <div className="camp-admin-hero-copy">
          <span className="camp-admin-eyebrow">
            <span></span>
            CAMPULSE CONTROL CENTRE
          </span>

          <h1>
            Make campus
            <br />
            <em>happen.</em>
          </h1>

          <p>
            Your space to bring campus experiences to life.
            Create events, manage registrations and keep
            everything running smoothly.
          </p>

          <button
            className="camp-admin-primary"
            onClick={() => {
              if (showEventForm) {
                resetEventForm();
              }

              setShowEventForm(!showEventForm);
            }}
          >
            {showEventForm ? "Close event form" : "+ Create an event"}
            <span>→</span>
          </button>
        </div>

        <div className="camp-admin-hero-art">
          <AdminIllustration />
          <span className="admin-art-note">PLAN IT. MAKE IT HAPPEN.</span>
        </div>
      </section>

      {/* DASHBOARD STATS */}
      <section className="camp-admin-stats">
        <article className="camp-admin-stat">
          <div className="admin-stat-top">
            <span>01 / EVENTS</span>
            <span className="admin-stat-icon">✳</span>
          </div>
          <strong>{events.length}</strong>
          <p>Total events listed</p>
        </article>

        <article className="camp-admin-stat stat-orange">
          <div className="admin-stat-top">
            <span>02 / REGISTRATIONS</span>
            <span className="admin-stat-icon">↗</span>
          </div>
          <strong>{registrations.length}</strong>
          <p>Student registrations</p>
        </article>

        <article className="camp-admin-stat stat-yellow">
          <div className="admin-stat-top">
            <span>03 / UPCOMING</span>
            <span className="admin-stat-icon">◷</span>
          </div>
          <strong>{upcomingEvents.length}</strong>
          <p>Scheduled experiences</p>
        </article>

        <article className="camp-admin-stat stat-blue">
          <div className="admin-stat-top">
            <span>04 / CAPACITY</span>
            <span className="admin-stat-icon">◎</span>
          </div>
          <strong>{totalCapacity > 0
            ? `${Math.round((totalRegistered / totalCapacity) * 100)}%`
            : "0%"}
          </strong>
          <p>Overall seats filled</p>
        </article>
      </section>

      {/* EVENT FORM */}
      {showEventForm && (
        <section className="camp-admin-form-section">
          <div className="camp-admin-section-heading">
            <div>
              <span className="camp-admin-eyebrow">
                {editingEvent ? "UPDATE EXPERIENCE" : "NEW EXPERIENCE"}
              </span>
              <h2>{editingEvent ? "Edit event." : "Create an event."}</h2>
            </div>

            <button
              className="camp-admin-close"
              type="button"
              onClick={() => {
                resetEventForm();
                setShowEventForm(false);
              }}
            >
              ✕
            </button>
          </div>

          <form className="camp-admin-form" onSubmit={handleEventSubmit}>
            <label>
              Event name
              <input
                type="text"
                placeholder="Hackathon 2026"
                value={eventForm.name}
                onChange={(e) => updateField("name", e.target.value)}
                required
              />
            </label>

            <label>
              Category
              <select
                value={eventForm.category}
                onChange={(e) => updateField("category", e.target.value)}
              >
                <option value="Technical">Technical</option>
                <option value="Workshop">Workshop</option>
                <option value="Competition">Competition</option>
                <option value="Cultural">Cultural</option>
              </select>
            </label>

            <label>
              Date
              <input
                type="text"
                placeholder="20 October 2026"
                value={eventForm.date}
                onChange={(e) => updateField("date", e.target.value)}
                required
              />
            </label>

            <label>
              Time
              <input
                type="text"
                placeholder="10:00 AM – 1:00 PM"
                value={eventForm.time}
                onChange={(e) => updateField("time", e.target.value)}
                required
              />
            </label>

            <label>
              Venue
              <select
                value={eventForm.venue}
                onChange={(e) => updateField("venue", e.target.value)}
              >
                <option value="Raman Block">Raman Block</option>
                <option value="Vishwakarma Block">Vishwakarma Block</option>
              </select>
            </label>

            <label>
              Capacity
              <input
                type="number"
                min="1"
                placeholder="60"
                value={eventForm.capacity}
                onChange={(e) => updateField("capacity", e.target.value)}
                required
              />
            </label>

            <label className="camp-admin-full-field">
              Event description
              <textarea
                placeholder="Tell students what makes this event special..."
                value={eventForm.description}
                onChange={(e) => updateField("description", e.target.value)}
                required
              />
            </label>

            <div className="camp-admin-form-actions">
              <button
                type="submit"
                className="camp-admin-primary"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingEvent
                    ? "Save changes"
                    : "Publish event"}
                <span>→</span>
              </button>

              <button
                type="button"
                className="camp-admin-secondary"
                onClick={() => {
                  resetEventForm();
                  setShowEventForm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* EVENT MANAGEMENT */}
      <section className="camp-admin-events">
        <div className="camp-admin-section-heading">
          <div>
            <span className="camp-admin-eyebrow">THE CAMPUS CALENDAR</span>
            <h2>Manage events<span>.</span></h2>
          </div>

          <span className="camp-admin-count">
            {events.length} TOTAL
          </span>
        </div>

        {events.length === 0 ? (
          <div className="camp-admin-empty">
            <span>✳</span>
            <h3>No events created yet.</h3>
            <p>Create your first campus event to get started.</p>
          </div>
        ) : (
          <div className="camp-admin-event-grid">
            {events.map((event) => {
              const registered = Number(event.registered) || 0;
              const capacity = Number(event.capacity) || 0;
              const isFull = capacity > 0 && registered >= capacity;
              const fillPercentage = capacity > 0
                ? Math.min((registered / capacity) * 100, 100)
                : 0;

              return (
                <article className="camp-admin-event-card" key={event.id}>
                  <div className="admin-event-card-top">
                    <span className="admin-event-category">
                      {event.category}
                    </span>

                    <span className={isFull
                      ? "admin-event-status full"
                      : "admin-event-status available"}
                    >
                      {isFull ? "FULL" : "OPEN"}
                    </span>
                  </div>

                  <h3>{event.name}</h3>

                  <p className="admin-event-date">
                    {event.date} <span>·</span> {event.time}
                  </p>

                  <p className="admin-event-venue">
                    <span>⌖</span> {event.venue}
                  </p>

                  <div className="admin-capacity-block">
                    <div className="admin-capacity-label">
                      <span>REGISTRATION CAPACITY</span>
                      <strong>{registered}/{capacity}</strong>
                    </div>

                    <div className="admin-capacity-track">
                      <div
                        className="admin-capacity-fill"
                        style={{ width: `${fillPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="admin-event-actions">
                    <button
                      type="button"
                      className="admin-edit-action"
                      onClick={() => handleEditEvent(event)}
                    >
                      Edit event
                    </button>

                    <button
                      type="button"
                      className="admin-delete-action"
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* STUDENT REGISTRATIONS */}
      <section className="camp-admin-registrations">
        <div className="camp-admin-section-heading registration-heading">
          <div>
            <span className="camp-admin-eyebrow">THE PEOPLE BEHIND THE EVENTS</span>
            <h2>Registered students<span>.</span></h2>
          </div>

          <span className="camp-admin-count">
            {filteredRegistrations.length} RESULTS
          </span>
        </div>

        <div className="camp-admin-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by student, email or event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {filteredRegistrations.length > 0 ? (
          <div className="camp-admin-table-wrap">
            <table className="camp-admin-table">
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL</th>
                  <th>COLLEGE / YEAR</th>
                  <th>PHONE</th>
                  <th>EVENT</th>
                </tr>
              </thead>

              <tbody>
                {filteredRegistrations.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="admin-student-name">
                        <span>
                          {(student.name || "?").charAt(0).toUpperCase()}
                        </span>
                        <strong>{student.name || "Unknown"}</strong>
                      </div>
                    </td>

                    <td>{student.email || "—"}</td>
                    <td>{student.collegeYear || "—"}</td>
                    <td>{student.phone || "—"}</td>
                    <td>
                      <span className="admin-table-event">
                        {getEvent(student.eventId)?.name || "Unknown event"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="camp-admin-empty admin-no-results">
            <span>⌕</span>
            <h3>No registrations found.</h3>
            <p>
              {search
                ? "Try searching with a different name, email or event."
                : "Student registrations will appear here."}
            </p>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="camp-admin-footer">
        <span>✳</span>
        <p>Good events don't happen by accident. Keep creating.</p>
        <span>✳</span>
      </footer>
    </main>
  );
}

export default Admin;
