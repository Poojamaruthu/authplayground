import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Cookies.css";

const Cookies = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [accessToken, setAccessToken] = useState(null);
  const [accessTime, setAccessTime] = useState(60);
  const [refreshTime, setRefreshTime] = useState(3600);
  const [loggedIn, setLoggedIn] = useState(false);
  const [mood, setMood] = useState("idle");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    try {
      const res = await axios.post(
        "https://authplayground-backend.onrender.com/api/auth/login-cookie",
        { email, password },
        { withCredentials: true }
      );

      setAccessToken(res.data.accessToken);
      setLoggedIn(true);
      setAccessTime(60);
      setRefreshTime(3600);
      setMood("success");
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  const refreshAccessToken = async () => {
    try {
      const res = await axios.post(
        "https://authplayground-backend.onrender.com/api/auth/refresh-token",
        {},
        { withCredentials: true }
      );

      setAccessToken(res.data.accessToken);
      setAccessTime(60);
    } catch (err) {
      console.log("Refresh failed");
      logout();
    }
  };

  useEffect(() => {
    if (!loggedIn || accessTime <= 0) return;
    const interval = setInterval(() => {
      setAccessTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loggedIn, accessTime]);

  useEffect(() => {
    if (!loggedIn || refreshTime <= 0) return;
    const interval = setInterval(() => {
      setRefreshTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loggedIn, refreshTime]);

  useEffect(() => {
    if (!loggedIn) return;
    if (accessTime === 0) {
      refreshAccessToken();
    }
  }, [accessTime]);

  const logout = () => {
    setAccessToken(null);
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setAccessTime(60);
    setRefreshTime(3600);
    setMood("logout");
  };

  const moodMap = {
    idle:    { emoji: "🔓", label: "Not logged in" },
    success: { emoji: "🥳", label: "Logged in!" },
    logout:  { emoji: "😐", label: "Logged out" },
  };

  const currentMood = moodMap[mood];

  const LESSONS = [
    { id: "lesson-1", num: "01", label: "What Are Cookies", emoji: "🍪" },
    { id: "lesson-2", num: "02", label: "LocalStorage vs Cookies", emoji: "🔄" },
    { id: "lesson-3", num: "03", label: "Access Token", emoji: "🔐" },
    { id: "lesson-4", num: "04", label: "Refresh Token", emoji: "🔁" },
    { id: "lesson-5", num: "05", label: "Why Two Tokens", emoji: "🧠" },
    { id: "lesson-6", num: "06", label: "What If Stolen", emoji: "🚨" },
    { id: "lesson-7", num: "07", label: "Protection Methods", emoji: "🛡️" },
  ];

  return (
    <div className="ck-root">

      {/* NAV */}
      <header className="ck-nav">
        <Link to="/" className="ck-nav-logo">🔐 Auth Playground</Link>
        <span className="ck-nav-tag">Cookies · Access &amp; Refresh Tokens</span>
      </header>

      <main className="ck-main">

        {/* HERO */}
        <section className="ck-hero ck-fade-in">
          <p className="ck-eyebrow">✨ Interactive Learning · 7 Lessons</p>
          <h1 className="ck-title">Cookies &amp; Token Auth 🍪</h1>
          <p className="ck-subtitle">
            Learn how HttpOnly cookies, access tokens, and refresh tokens work together
            to keep users securely logged in — without the XSS risk of localStorage.
          </p>
        </section>

        {/* TOC */}
        <nav className="ck-toc ck-fade-in-delay-1">
          {LESSONS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="ck-toc-item">
              <span className="ck-toc-emoji">{l.emoji}</span>
              <span className="ck-toc-num">{l.num}</span>
              <span className="ck-toc-label">{l.label}</span>
            </a>
          ))}
        </nav>

        {/* LIVE DEMO */}
        <section className="ck-section ck-lesson ck-fade-in-delay-2">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">🧪</span>
            <div>
              <p className="ck-lesson-tag">Live Demo</p>
              <h2 className="ck-section-title">Try it — login with cookie-based auth</h2>
            </div>
          </div>

          {!loggedIn && (
            <>
              <div className="ck-form-row">
                <div className="ck-field">
                  <label className="ck-label">📧 Email</label>
                  <input
                    className="ck-input"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="ck-field">
                  <label className="ck-label">🔑 Password</label>
                  <input
                    className="ck-input"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              <div className="ck-btn-row">
                <button className="ck-btn-primary" onClick={handleLogin}>
                  🔑 Login with Cookie Auth
                </button>
              </div>
            </>
          )}

          <div className={`ck-mood ck-mood--${mood}`}>
            <span className="ck-mood-emoji">{currentMood.emoji}</span>
            <span className="ck-mood-label">{currentMood.label}</span>
            {loggedIn && (
              <>
                <span className="ck-mood-timer">⏳ Access: {accessTime}s</span>
                <span className="ck-mood-timer">🔁 Refresh: {refreshTime} (1 hr) </span>
              </>
            )}
          </div>

          {loggedIn && (
            <div className="ck-token-section ck-slide-in">
              <div className="ck-token-header">
                <h3 className="ck-section-title">🔐 Access Token (frontend demo only)</h3>
                <span className="ck-reaction">🍪 Refresh token lives in a secure HttpOnly cookie!</span>
              </div>

              {/* Refresh info banner */}
              <div className="ck-refresh-banner">
                <span className="ck-refresh-banner-icon">🔄</span>
                <div>
                  <strong>Auto-refresh every 60 seconds</strong>
                  <p>
                    Watch the token below change automatically when the timer hits 0 — the
                    backend silently issues a brand new access token using the HttpOnly refresh
                    token cookie. <strong>You never have to log in again.</strong>
                  </p>
                </div>
                <div className="ck-refresh-countdown">
                  <span className="ck-refresh-countdown-num">{accessTime}</span>
                  <span className="ck-refresh-countdown-label">sec until refresh</span>
                </div>
              </div>

              <pre className={`ck-token-block${accessTime <= 3 ? " ck-token-block--flashing" : ""}`}>
                {accessToken || "Refreshing… new token incoming ⏳"}
              </pre>

              <p className="ck-body ck-warning-body">
                Unlike localStorage, the refresh token is in an HttpOnly cookie — JavaScript
                can't touch it. The browser sends it automatically with each request. ✅
              </p>
              <div className="ck-btn-row" style={{ marginTop: "1rem" }}>
                <button className="ck-btn-ghost" onClick={logout}>
                  🚪 Logout
                </button>
              </div>
            </div>
          )}
        </section>

        <hr className="ck-divider" />

        {/* LESSON 01 */}
        <section id="lesson-1" className="ck-section ck-lesson ck-fade-in-delay-1">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">01</span>
            <div>
              <p className="ck-lesson-tag">🍪 What Are Cookies</p>
              <h2 className="ck-section-title">Browser-managed storage that travels with requests</h2>
            </div>
          </div>

          <p className="ck-body">
            Cookies are a way for the browser to <strong>store small pieces of data</strong> and
            automatically send them with every request — so the server always knows who you are.
          </p>

          <div className="ck-fixes">
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🧠</span>
              <div>
                <strong>Remember users across pages</strong>
                <p>Cookies persist across navigation — the browser re-attaches them automatically.</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">📡</span>
              <div>
                <strong>Auto-sent with every request</strong>
                <p>No manual attachment needed — unlike localStorage tokens, cookies just travel.</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🛡️</span>
              <div>
                <strong>HttpOnly = invisible to JavaScript</strong>
                <p>With the HttpOnly flag set, no script on the page can ever read the cookie — even a malicious one.</p>
              </div>
            </div>
          </div>

          <p className="ck-body" style={{ marginTop: "1rem" }}>
            💡 <em>Think of cookies as "browser-managed secure storage that travels with requests automatically."</em>
          </p>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 02 */}
        <section id="lesson-2" className="ck-section ck-lesson ck-fade-in-delay-2">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">02</span>
            <div>
              <p className="ck-lesson-tag">🔄 LocalStorage vs Cookies</p>
              <h2 className="ck-section-title">Why cookies win for authentication</h2>
            </div>
          </div>

          <div className="ck-compare-grid">
            <div className="ck-compare-col">
              <h3 className="ck-compare-title">💾 LocalStorage</h3>
              <ul className="ck-compare-list">
                <li><span className="ck-compare-good">✅</span> Easy to read/write from JS</li>
                <li><span className="ck-compare-good">✅</span> Great for UI data, themes</li>
                <li><span className="ck-compare-bad">❌</span> Readable by any script on the page</li>
                <li><span className="ck-compare-bad">❌</span> Wide open to XSS theft</li>
                <li><span className="ck-compare-bad">❌</span> Not sent automatically to server</li>
              </ul>
            </div>
            <div className="ck-compare-col ck-compare-col--highlight">
              <h3 className="ck-compare-title">🍪 HttpOnly Cookie</h3>
              <ul className="ck-compare-list">
                <li><span className="ck-compare-good">✅</span> Invisible to JavaScript entirely</li>
                <li><span className="ck-compare-good">✅</span> Sent automatically with every request</li>
                <li><span className="ck-compare-good">✅</span> Survives XSS — script can't read it</li>
                <li><span className="ck-compare-warn">⚠️</span> Needs CSRF protection</li>
                <li><span className="ck-compare-warn">⚠️</span> Slightly more backend setup</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 03 */}
        <section id="lesson-3" className="ck-section ck-lesson ck-fade-in-delay-3">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">03</span>
            <div>
              <p className="ck-lesson-tag">🔐 Access Token</p>
              <h2 className="ck-section-title">Your temporary digital ID card</h2>
            </div>
          </div>

          <p className="ck-body">
            HTTP is <strong>stateless</strong> — the server does not remember you between requests.
            Every request is treated like a new user. After login, the server gives you an
            <strong> access token</strong> you send with every API call.
          </p>

          <div className="ck-vflow">
            {[
              { emoji: "🔑", step: "Login", sub: "email + password" },
              { emoji: "🏭", step: "Server issues access token", sub: "short-lived JWT" },
              { emoji: "📨", step: "Token sent with every request", sub: "Authorization header" },
              { emoji: "✅", step: "Server verifies", sub: "→ Access granted" },
            ].map((item, i, arr) => (
              <React.Fragment key={i}>
                <div className="ck-vflow-step">
                  <span className="ck-vflow-emoji">{item.emoji}</span>
                  <div className="ck-vflow-text">
                    <span className="ck-vflow-label">{item.step}</span>
                    <span className="ck-vflow-sub">{item.sub}</span>
                  </div>
                </div>
                {i < arr.length - 1 && <div className="ck-vflow-arrow">↓</div>}
              </React.Fragment>
            ))}
          </div>

          <div className="ck-scenario">
            <p className="ck-scenario-title">⏱️ Access token characteristics</p>
            <ol className="ck-scenario-steps">
              <li>Short life — typically 10–15 minutes (1 min in this demo)</li>
              <li>Used for all normal API requests</li>
              <li>If stolen → attacker can only use it until it expires</li>
              <li>Stored in memory (not localStorage) in secure setups</li>
            </ol>
          </div>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 04 */}
        <section id="lesson-4" className="ck-section ck-lesson ck-fade-in-delay-1">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">04</span>
            <div>
              <p className="ck-lesson-tag">🔁 Refresh Token</p>
              <h2 className="ck-section-title">Your membership card that renews access</h2>
            </div>
          </div>

          <p className="ck-body">
            With only an access token, users get logged out every few minutes when it expires.
            Making it long-lived creates a security risk. The fix: a separate <strong>refresh token</strong>.
          </p>

          <div className="ck-vflow">
            {[
              { emoji: "🔑", step: "Login", sub: "access token + refresh token issued" },
              { emoji: "⌛", step: "Access token expires", sub: "after ~15 min" },
              { emoji: "📞", step: "Frontend calls /refresh", sub: "sends refresh token (via cookie)" },
              { emoji: "🔍", step: "Server checks refresh token", sub: "still valid in DB?" },
              { emoji: "🎟️", step: "New access token issued", sub: "session continues ✅" },
            ].map((item, i, arr) => (
              <React.Fragment key={i}>
                <div className="ck-vflow-step">
                  <span className="ck-vflow-emoji">{item.emoji}</span>
                  <div className="ck-vflow-text">
                    <span className="ck-vflow-label">{item.step}</span>
                    <span className="ck-vflow-sub">{item.sub}</span>
                  </div>
                </div>
                {i < arr.length - 1 && <div className="ck-vflow-arrow">↓</div>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 05 */}
        <section id="lesson-5" className="ck-section ck-lesson ck-fade-in-delay-2">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">05</span>
            <div>
              <p className="ck-lesson-tag">🧠 Why Two Tokens</p>
              <h2 className="ck-section-title">Security + user experience, balanced</h2>
            </div>
          </div>

          <p className="ck-body">
            We want the perfect balance of <strong>Security + User Experience</strong>. Neither extreme works alone.
          </p>

          <div className="ck-compare-grid">
            <div className="ck-compare-col">
              <h3 className="ck-compare-title">Only short access token</h3>
              <ul className="ck-compare-list">
                <li><span className="ck-compare-bad">😤</span> Expires too fast — bad UX</li>
                <li><span className="ck-compare-bad">❌</span> User logs in every 5 minutes</li>
              </ul>
            </div>
            <div className="ck-compare-col ck-compare-col--highlight">
              <h3 className="ck-compare-title">Two-token system</h3>
              <ul className="ck-compare-list">
                <li><span className="ck-compare-good">🎬</span> Access token = movie ticket (short-lived)</li>
                <li><span className="ck-compare-good">🎫</span> Refresh token = membership card (long-lived)</li>
                <li><span className="ck-compare-good">✅</span> Damage window stays small if stolen</li>
              </ul>
            </div>
          </div>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 06 */}
        <section id="lesson-6" className="ck-section ck-lesson ck-fade-in-delay-3">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">06</span>
            <div>
              <p className="ck-lesson-tag">🚨 What If Stolen</p>
              <h2 className="ck-section-title">The real danger is a stolen refresh token</h2>
            </div>
          </div>

          <div className="ck-fixes">
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🔐</span>
              <div>
                <strong>Access Token Stolen</strong>
                <p>Attacker can use it like a real user — but only until it expires. Very short damage window. ✅</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">⚠️</span>
              <div>
                <strong>Refresh Token Stolen — this is dangerous</strong>
                <p>Attacker can generate new access tokens again and again, staying logged in indefinitely. 😱 This is why refresh tokens need extra protection.</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="ck-divider" />

        {/* LESSON 07 */}
        <section id="lesson-7" className="ck-section ck-lesson ck-fade-in-delay-1">
          <div className="ck-lesson-head">
            <span className="ck-lesson-num">07</span>
            <div>
              <p className="ck-lesson-tag">🛡️ Protection Methods</p>
              <h2 className="ck-section-title">Real-world security layers</h2>
            </div>
          </div>

          <div className="ck-fixes">
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🍪</span>
              <div>
                <strong>1. Store in HttpOnly Cookies</strong>
                <p>JavaScript cannot access them. Only the browser sends them automatically. Protects against XSS attacks entirely. 🛡️</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🔄</span>
              <div>
                <strong>2. Rotate Refresh Tokens</strong>
                <p>Every time a refresh token is used, issue a new one and invalidate the old one immediately. Even if someone steals an old token, it's already useless. 👉</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🗄️</span>
              <div>
                <strong>3. Store Refresh Token in Database</strong>
                <p>Server saves the refresh token in DB on login. Every refresh request is checked against the DB. If the token isn't in DB → reject immediately. 🚫</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">📱</span>
              <div>
                <strong>4. Detect Unusual Device / IP Usage</strong>
                <p>New device, different country, unusual IP change mid-session — if suspicious, block and force re-login. 🔒</p>
              </div>
            </div>
            <div className="ck-fix-item">
              <span className="ck-fix-icon">🚪</span>
              <div>
                <strong>5. Force Logout Sessions</strong>
                <p>Server deletes refresh token from DB — user is immediately logged out everywhere. "Logout all devices" removes all refresh tokens at once. ✅</p>
              </div>
            </div>
          </div>

          <div className="ck-recap">
            <p className="ck-flow-label">🎓 Final Summary</p>
            <ol className="ck-scenario-steps">
              <li>Cookies auto-send with requests — no manual attachment needed. 🍪</li>
              <li>HttpOnly cookies are invisible to JavaScript — XSS-proof. 🛡️</li>
              <li>Access tokens are short-lived — limit damage if stolen. 🔐</li>
              <li>Refresh tokens silently renew access — smooth UX without re-login. 🔁</li>
              <li>DB storage + rotation + monitoring = full session control. 🗄️</li>
            </ol>
          </div>
        </section>

      </main>

      <footer className="ck-footer">
        <Link to="/">← Back to Auth Playground</Link>
      </footer>

    </div> 
  );
};

export default Cookies;