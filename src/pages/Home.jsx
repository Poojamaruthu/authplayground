import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">

      <div className="left">
        <h1 className="title">Auth Playground</h1>
        <p className="subtitle">
          Learn authentication concepts in a simple interactive way
        </p>
        <p className="desc">
          Understand Local Storage, Cookies, Access Tokens, and Refresh Tokens
          with real examples and hands-on demos.
        </p>
        <div className="btn-group">
          <button className="btn" onClick={() => navigate("/local")}>
            Learn Local Storage
          </button>
          <button className="btn" onClick={() => navigate("/cookies")}>
            Learn Cookies
          </button>
        </div>
      </div>

      <div className="right">
        <div className="orbit-scene">
          <div className="ring ring1" />
          <div className="ring ring2" />

          <div className="center-node">
            <svg width="36" height="42" viewBox="0 0 36 42" fill="none">
              <rect x="3" y="18" width="30" height="22" rx="5" fill="#420230"/>
              <path d="M9 18V13a9 9 0 0 1 18 0v5" stroke="#420230" strokeWidth="4" strokeLinecap="round" fill="none"/>
              <circle cx="18" cy="29" r="3.5" fill="white" opacity="0.7"/>
              <rect x="16.5" y="29" width="3" height="5" rx="1.5" fill="white" opacity="0.7"/>
            </svg>
          </div>

          <div className="orbit orbit-outer">
            <div className="token token-jwt">JWT</div>
            <div className="token token-ls">localStorage</div>
          </div>

          <div className="orbit orbit-inner">
            <div className="token token-cookie">cookie</div>
            <div className="token token-refresh">refresh</div>
          </div>

          <div className="dot-particle p1" />
          <div className="dot-particle p2" />
          <div className="dot-particle p3" />
          <div className="dot-particle p4" />
          <div className="dot-particle p5" />
        </div>
      </div>

    </div>
  );
}