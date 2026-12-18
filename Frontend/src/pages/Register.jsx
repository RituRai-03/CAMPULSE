
import { useState } from "react";

function RegisterIllustration() {
  return (
    <svg
      viewBox="0 0 440 390"
      className="register-illustration"
      role="img"
      aria-label="Cartoon student celebrating with a notebook"
    >
      <ellipse cx="220" cy="350" rx="155" ry="17" fill="#e8d9bd" />

      <circle cx="220" cy="175" r="145" fill="#f6df9c" />

      {/* Decorative shapes */}
      <circle cx="90" cy="100" r="17" fill="#e4a34b" />
      <circle cx="350" cy="270" r="12" fill="#d87852" />
      <path d="M325 85 L333 103 L351 111 L333 119 L325 137 L317 119 L299 111 L317 103Z" fill="#d87852" />
      <path d="M92 220 L98 233 L111 239 L98 245 L92 258 L86 245 L73 239 L86 233Z" fill="#426bff" />

      {/* Backpack */}
      <path
        d="M245 190 Q305 175 320 235 L314 316 L251 316 L235 226Z"
        fill="#426b55"
        stroke="#263f34"
        strokeWidth="5"
      />
      <path
        d="M267 235 Q293 220 309 244 L306 284 L265 284Z"
        fill="#60836a"
      />

      {/* Body */}
      <path
        d="M135 215 Q150 187 188 187 L248 193 Q278 207 280 270 L269 340 L132 340 L122 267Z"
        fill="#d87852"
        stroke="#263f34"
        strokeWidth="5"
      />

      {/* Neck */}
      <rect x="190" y="164" width="43" height="42" rx="15" fill="#c98259" />

      {/* Face */}
      <ellipse
        cx="211"
        cy="127"
        rx="60"
        ry="68"
        fill="#d9956d"
        stroke="#263f34"
        strokeWidth="5"
      />

      {/* Hair */}
      <path
        d="M151 121 Q139 58 198 48 Q263 39 273 108
           Q251 88 229 93 Q196 110 169 91
           Q171 110 151 121Z"
        fill="#44352d"
        stroke="#263f34"
        strokeWidth="5"
      />

      {/* Face */}
      <ellipse cx="189" cy="133" rx="5" ry="7" fill="#292622" />
      <ellipse cx="233" cy="133" rx="5" ry="7" fill="#292622" />
      <path
        d="M195 157 Q211 173 227 157"
        fill="none"
        stroke="#743d35"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="173" cy="149" r="8" fill="#e9a08b" opacity=".65" />
      <circle cx="249" cy="149" r="8" fill="#e9a08b" opacity=".65" />

      {/* Raised left arm */}
      <path
        d="M145 230 Q113 204 108 153"
        fill="none"
        stroke="#d9956d"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <circle cx="107" cy="143" r="13" fill="#d9956d" />

      {/* Right arm */}
      <path
        d="M266 231 Q291 250 278 285"
        fill="none"
        stroke="#d9956d"
        strokeWidth="19"
        strokeLinecap="round"
      />

      {/* Notebook */}
      <g transform="rotate(8 320 160)">
        <rect
          x="290"
          y="115"
          width="75"
          height="95"
          rx="7"
          fill="#426bff"
          stroke="#263f34"
          strokeWidth="4"
        />
        <rect x="300" y="125" width="58" height="75" rx="3" fill="#fff8e9" />
        <path d="M310 145 H348 M310 160 H348 M310 175 H340" stroke="#d8cdb7" strokeWidth="3" />
        <path d="M290 145 H299 M290 165 H299 M290 185 H299" stroke="#fff8e9" strokeWidth="3" />
      </g>

      {/* Legs and shoes */}
      <path d="M155 333 L150 354" stroke="#263f34" strokeWidth="17" strokeLinecap="round" />
      <path d="M247 333 L254 354" stroke="#263f34" strokeWidth="17" strokeLinecap="round" />
      <path d="M135 357 Q150 345 170 358" stroke="#426b55" strokeWidth="12" strokeLinecap="round" />
      <path d="M242 358 Q260 345 278 358" stroke="#426b55" strokeWidth="12" strokeLinecap="round" />

      {/* Sparkles */}
      <path d="M175 45 L180 57 L192 62 L180 67 L175 79 L170 67 L158 62 L170 57Z" fill="#e4a34b" />
      <circle cx="370" cy="150" r="6" fill="#426b55" />
    </svg>
  );
}

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [collegeYear, setCollegeYear] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          collegeYear,
        }),
      });

    const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed"
        );
      }

      setSuccess(
        "Account created successfully. Redirecting to login..."
      );

      setTimeout(() => {
        window.location.href = "/login";
      }, 1200);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="camp-login-page camp-register-page">
      <div className="camp-login-decoration decoration-one">✳</div>
      <div className="camp-login-decoration decoration-two">✦</div>

      <section className="camp-login-layout">

        {/* LEFT: INTRODUCTION */}
        <div className="camp-login-story">
          <span className="camp-login-kicker">
            <span className="kicker-dot"></span>
            YOUR CAMPUS JOURNEY STARTS HERE
          </span>

          <h1>
            Make your
            <br />
            campus
            <br />
            <span>count.</span>
          </h1>

          <p className="camp-login-description">
            One account. Endless experiences.
            Join your campus community, discover
            events and create memories worth keeping.
          </p>

          <div className="camp-login-art">
            <RegisterIllustration />
          </div>

          <div className="camp-login-caption">
            <span className="caption-star">✳</span>
            <span>Meet. Explore. Experience.</span>
          </div>
        </div>

        {/* RIGHT: REGISTER CARD */}
        <div className="camp-login-card camp-register-card">
          <div className="camp-login-card-top">
            <span className="camp-login-mini-logo">C.</span>
            <span className="camp-login-card-label">
              JOIN THE COMMUNITY
            </span>
          </div>

          <h2>Create your account.</h2>

          <p className="camp-login-subtitle">
            Let's get you started with CAMPULSE.
          </p>

          <form
            className="camp-login-form"
            onSubmit={handleRegister}
          >
            <label htmlFor="register-name">Full name</label>

            <input
              id="register-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />

            <label htmlFor="register-email">Email address</label>

            <input
              id="register-email"
              type="email"
              placeholder="student@campus.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label htmlFor="register-year">College / Year</label>

            <input
              id="register-year"
              type="text"
              placeholder="e.g. B.Tech 2nd Year"
              value={collegeYear}
              onChange={(e) => setCollegeYear(e.target.value)}
              required
            />

            <label htmlFor="register-password">Password</label>

            <div className="camp-login-password-wrap">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="camp-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <div className="camp-login-error" role="alert">
                <span>!</span>
                {error}
              </div>
            )}

            {success && (
              <div className="camp-register-success" role="status">
                <span>✓</span>
                {success}
              </div>
            )}

            <button
              type="submit"
              className="camp-login-submit"
              disabled={loading || Boolean(success)}
            >
              {loading
                ? "Creating your account..."
                : success
                  ? "Account created"
                  : "Create account"}
              {!loading && !success && <span>→</span>}
            </button>
          </form>

          <div className="camp-login-divider">
            <span></span>
            <p>ALREADY PART OF CAMPULSE?</p>
            <span></span>
          </div>

          <div className="camp-login-register">
            <p>Already have an account?</p>

            <button
              type="button"
              onClick={() => {
                window.location.href = "/login";
              }}
            >
              Sign in to your account →
            </button>
          </div>

          <p className="camp-login-footnote">
            Your campus story begins with one step.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
