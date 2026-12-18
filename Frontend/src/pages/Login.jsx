
import { useState } from "react";

function LoginIllustration() {
  return (
    <svg
      viewBox="0 0 440 390"
      className="login-illustration"
      role="img"
      aria-label="Cartoon student holding books"
    >
      <ellipse cx="220" cy="350" rx="160" ry="17" fill="#e8d9bd" />

      <circle cx="220" cy="175" r="145" fill="#f6df9c" />
      <circle cx="325" cy="75" r="24" fill="#f3b94f" />
      <path
        d="M55 270 Q30 180 92 105"
        fill="none"
        stroke="#e8bd6c"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="7 12"
      />

      {/* Backpack */}
      <path
        d="M265 190 Q315 175 326 235 L315 315 L257 315 L248 225Z"
        fill="#426b55"
        stroke="#263f34"
        strokeWidth="5"
      />
      <path
        d="M273 232 Q300 215 318 241 L314 281 L270 281Z"
        fill="#60836a"
      />

      {/* Body */}
      <path
        d="M140 225 Q150 190 190 190 L252 195 Q286 208 288 270 L275 340 L132 340 L125 272Z"
        fill="#e7a83e"
        stroke="#263f34"
        strokeWidth="5"
      />
      <path
        d="M188 205 L211 235 L237 205"
        fill="none"
        stroke="#fff1d0"
        strokeWidth="5"
      />

      {/* Neck */}
      <rect x="190" y="165" width="45" height="42" rx="16" fill="#c98259" />

      {/* Face */}
      <ellipse
        cx="210"
        cy="128"
        rx="61"
        ry="70"
        fill="#d9956d"
        stroke="#263f34"
        strokeWidth="5"
      />

      {/* Hair */}
      <path
        d="M150 126 Q132 60 198 48 Q269 40 274 111
           Q251 88 233 91 Q205 111 172 92
           Q171 113 150 126Z"
        fill="#44352d"
        stroke="#263f34"
        strokeWidth="5"
      />
      <path
        d="M151 119 Q138 144 151 164"
        fill="none"
        stroke="#44352d"
        strokeWidth="15"
        strokeLinecap="round"
      />

      {/* Face details */}
      <ellipse cx="188" cy="133" rx="5" ry="7" fill="#292622" />
      <ellipse cx="232" cy="133" rx="5" ry="7" fill="#292622" />
      <path
        d="M196 157 Q210 170 225 157"
        fill="none"
        stroke="#743d35"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="173" cy="149" r="8" fill="#e9a08b" opacity=".65" />
      <circle cx="247" cy="149" r="8" fill="#e9a08b" opacity=".65" />

      {/* Book stack */}
      <g transform="rotate(-9 115 260)">
        <rect
          x="50"
          y="230"
          width="95"
          height="28"
          rx="5"
          fill="#426bff"
          stroke="#263f34"
          strokeWidth="4"
        />
        <rect
          x="56"
          y="260"
          width="95"
          height="28"
          rx="5"
          fill="#f4f0e5"
          stroke="#263f34"
          strokeWidth="4"
        />
        <rect
          x="48"
          y="290"
          width="105"
          height="28"
          rx="5"
          fill="#d87852"
          stroke="#263f34"
          strokeWidth="4"
        />
        <path d="M68 242 H125 M72 273 H130 M65 303 H130" stroke="#fff" strokeWidth="3" />
      </g>

      {/* Arms */}
      <path
        d="M145 232 Q115 245 126 285"
        fill="none"
        stroke="#d9956d"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M270 240 Q290 260 275 286"
        fill="none"
        stroke="#d9956d"
        strokeWidth="19"
        strokeLinecap="round"
      />

      {/* Legs */}
      <path d="M155 333 L150 354" stroke="#263f34" strokeWidth="17" strokeLinecap="round" />
      <path d="M250 333 L258 354" stroke="#263f34" strokeWidth="17" strokeLinecap="round" />
      <path d="M135 357 Q150 345 170 358" stroke="#426b55" strokeWidth="12" strokeLinecap="round" />
      <path d="M245 358 Q265 345 280 358" stroke="#426b55" strokeWidth="12" strokeLinecap="round" />

      {/* Decorative stars */}
      <path d="M70 80 L77 96 L94 103 L77 110 L70 127 L63 110 L46 103 L63 96Z" fill="#e6a33c" />
      <path d="M355 190 L360 202 L373 207 L360 212 L355 225 L350 212 L337 207 L350 202Z" fill="#d87852" />
      <circle cx="340" cy="290" r="7" fill="#426bff" />
      <circle cx="95" cy="190" r="6" fill="#426b55" />
    </svg>
  );
}

function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

    if (!data.user || data.user.role !== role) {
  throw new Error(
    data.user
      ? `This account is registered as ${data.user.role}.`
      : "Invalid login response."
  );
}

      localStorage.setItem(
        "campulseUser",
        JSON.stringify(data.user)
      );

      if (data.user.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/";
      }
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="camp-login-page">
      <div className="camp-login-decoration decoration-one">✳</div>
      <div className="camp-login-decoration decoration-two">✦</div>

      <section className="camp-login-layout">

        {/* LEFT: Illustration and introduction */}
        <div className="camp-login-story">
          <span className="camp-login-kicker">
            <span className="kicker-dot"></span>
            YOUR CAMPUS, YOUR COMMUNITY
          </span>

          <h1>
            Every great
            <br />
            campus story
            <br />
            <span>starts here.</span>
          </h1>

          <p className="camp-login-description">
            Find your people, explore new experiences,
            and make your college days count.
          </p>

          <div className="camp-login-art">
            <LoginIllustration />
          </div>

          <div className="camp-login-caption">
            <span className="caption-star">✳</span>
            <span>Make memories. Find your moment.</span>
          </div>
        </div>

        {/* RIGHT: Login form */}
        <div className="camp-login-card">
          <div className="camp-login-card-top">
            <span className="camp-login-mini-logo">C.</span>
            <span className="camp-login-card-label">
              WELCOME TO CAMPULSE
            </span>
          </div>

          <h2>Welcome back!</h2>

          <p className="camp-login-subtitle">
            Your next campus adventure is waiting.
          </p>

          <div className="camp-login-role">
            <button
              type="button"
              className={role === "student" ? "selected" : ""}
              onClick={() => {
                setRole("student");
                setError("");
              }}
            >
              <span>🎒</span>
              Student
            </button>

            <button
              type="button"
              className={role === "admin" ? "selected" : ""}
              onClick={() => {
                setRole("admin");
                setError("");
              }}
            >
              <span>🧑‍💼</span>
              Admin
            </button>
          </div>

          <form className="camp-login-form" onSubmit={handleLogin}>
            <label htmlFor="login-email">Email address</label>

            <input
              id="login-email"
              type="email"
              placeholder={
                role === "admin"
                  ? "admin@campulse.com"
                  : "student@campus.com"
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <div className="camp-login-password-heading">
              <label htmlFor="login-password">Password</label>
            </div>

            <div className="camp-login-password-wrap">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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

            <button
              type="submit"
              className="camp-login-submit"
              disabled={loading}
            >
              {loading ? "Signing you in..." : "Let's go"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="camp-login-divider">
            <span></span>
            <p>GOOD TO SEE YOU AGAIN</p>
            <span></span>
          </div>

          {role === "student" && (
            <div className="camp-login-register">
              <p>New around here?</p>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/register";
                }}
              >
                Create your student account →
              </button>
            </div>
          )}

          <p className="camp-login-footnote">
            Made for campus life. Built for your moments.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
