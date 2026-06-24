"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
//import { useAuth } from "../hooks/useAuth";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // let result;
    // if (mode === "login") {
    //   result = await login(email, password);
    // } else {
    //   result = await register(name, email, password);
    // }

    // if (result.error) {
    //   setError(result.error);
    // } else {
    //   router.push("/dashboard");
    // }
    // setIsLoading(false);
  };

  const fillDemo = () => {
    setEmail("demo@lembra.ai");
    setPassword("demo123");
  };

  return (
    <div className="auth-page">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="auth-container slide-up">
        {/* Logo */}
        <div className="auth-logo">
          <div className="logo-icon float">🧠</div>
          <h1 className="font-display">
            lembra<span className="gradient-text">.ai</span>
          </h1>
          <p>Fixe o que aprendeu, para sempre.</p>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`tab-btn ${mode === "login" ? "active" : ""}`}
            onClick={() => { setMode("login"); setError(""); }}
          >
            Entrar
          </button>
          <button
            className={`tab-btn ${mode === "register" ? "active" : ""}`}
            onClick={() => { setMode("register"); setError(""); }}
          >
            Criar conta
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "register" && (
            <div className="field slide-up">
              <label>Nome</label>
              <input
                type="text"
                placeholder="Como você se chama?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="field">
            <label>E-mail</label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Senha</label>
            <input
              type="password"
              placeholder={mode === "register" ? "Mínimo 6 caracteres" : "••••••••"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? (
              <span className="loading-dots">
                <span /><span /><span />
              </span>
            ) : mode === "login" ? "Entrar" : "Criar conta"}
          </button>
        </form>

        {/* Demo */}
        {mode === "login" && (
          <button className="demo-btn" onClick={fillDemo}>
            ✦ Usar conta demo
          </button>
        )}
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
          background: var(--bg);
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .orb-1 {
          width: 400px; height: 400px;
          background: rgba(139, 92, 246, 0.15);
          top: -100px; left: -100px;
          animation: drift1 8s ease-in-out infinite;
        }

        .orb-2 {
          width: 300px; height: 300px;
          background: rgba(109, 40, 217, 0.1);
          bottom: -80px; right: -80px;
          animation: drift2 10s ease-in-out infinite;
        }

        .orb-3 {
          width: 200px; height: 200px;
          background: rgba(245, 158, 11, 0.06);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          animation: drift3 6s ease-in-out infinite;
        }

        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 20px); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -30px); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.3); }
        }

        .auth-container {
          width: 100%;
          max-width: 420px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 40px 36px;
          position: relative;
          z-index: 1;
          backdrop-filter: blur(20px);
        }

        .auth-logo {
          text-align: center;
          margin-bottom: 32px;
        }

        .logo-icon {
          font-size: 48px;
          display: block;
          margin-bottom: 12px;
        }

        .auth-logo h1 {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .auth-logo p {
          font-size: 14px;
          color: var(--text-muted);
          font-weight: 400;
        }

        .auth-tabs {
          display: flex;
          gap: 4px;
          background: var(--bg-elevated);
          padding: 4px;
          border-radius: var(--radius-sm);
          margin-bottom: 28px;
        }

        .tab-btn {
          flex: 1;
          padding: 9px;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }

        .tab-btn.active {
          background: var(--accent);
          color: white;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .field input {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          color: var(--text-primary);
          font-size: 15px;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
        }

        .field input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
        }

        .field input::placeholder {
          color: var(--text-muted);
        }

        .auth-error {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.3);
          border-radius: var(--radius-sm);
          padding: 10px 14px;
          font-size: 13px;
          color: var(--danger);
        }

        .btn-primary {
          background: var(--accent);
          color: white;
          border: none;
          border-radius: var(--radius-sm);
          padding: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
          margin-top: 4px;
        }

        .btn-primary:hover:not(:disabled) {
          background: var(--accent-glow);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .demo-btn {
          display: block;
          width: 100%;
          margin-top: 16px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 11px;
          color: var(--text-secondary);
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }

        .demo-btn:hover {
          border-color: var(--accent);
          color: var(--accent-light);
          background: rgba(139, 92, 246, 0.05);
        }

        .loading-dots {
          display: flex;
          gap: 4px;
          justify-content: center;
          align-items: center;
        }

        .loading-dots span {
          width: 6px; height: 6px;
          background: white;
          border-radius: 50%;
          animation: bounce 1.4s ease-in-out infinite both;
        }
        .loading-dots span:nth-child(2) { animation-delay: 0.16s; }
        .loading-dots span:nth-child(3) { animation-delay: 0.32s; }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}