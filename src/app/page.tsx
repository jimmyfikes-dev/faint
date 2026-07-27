"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LAUNCH_DATE = new Date("2026-10-01T00:00:00");
const KIT_FORM_URL = process.env.NEXT_PUBLIC_KIT_FORM_URL ?? "";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTimeLeft() {
  const diff = LAUNCH_DATE.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export default function ComingSoon() {
  const [time, setTime] = useState(getTimeLeft());
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  async function handleSubmit() {
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    try {
      const fd = new FormData();
      fd.append("email_address", email);
      await fetch(KIT_FORM_URL, { method: "POST", body: fd, mode: "no-cors" });
    } catch {
      // no-cors swallows errors — treat as success
    }
    setStatus("done");
  }

  return (
    <div style={styles.page}>
      {/* NAV */}
      <nav style={styles.nav}>
        <Image
          src="/images/Faint-web.png"
          alt="Faint"
          width={200}
          height={80}
          priority
          style={{ height: "85px", width: "auto" }}
        />
      </nav>

      {/* MAIN */}
      <main style={styles.main}>
        <div style={styles.center}>
          <p style={styles.eyebrow}>Coming October 1st</p>

          <div className="divider-line">
            <span style={styles.dividerDot} />
          </div>

          <h1 style={styles.headline}>
            Modest never meant
            <br />
            invisible.
          </h1>

          <p style={styles.subline}>
            Elegant women&apos;s clothing designed for the woman who doesn&apos;t need to try.
          </p>

          {/* Countdown */}
          <div style={styles.countdown}>
            {time === null ? (
              <p style={styles.liveText}>We&apos;re live.</p>
            ) : (
              <>
                <div style={styles.countdownItem}>
                  <span style={styles.countdownNumber}>{pad(time.d)}</span>
                  <span style={styles.countdownLabel}>Days</span>
                </div>
                <span style={styles.countdownSep}>·</span>
                <div style={styles.countdownItem}>
                  <span style={styles.countdownNumber}>{pad(time.h)}</span>
                  <span style={styles.countdownLabel}>Hours</span>
                </div>
                <span style={styles.countdownSep}>·</span>
                <div style={styles.countdownItem}>
                  <span style={styles.countdownNumber}>{pad(time.m)}</span>
                  <span style={styles.countdownLabel}>Minutes</span>
                </div>
                <span style={styles.countdownSep}>·</span>
                <div style={styles.countdownItem}>
                  <span style={styles.countdownNumber}>{pad(time.s)}</span>
                  <span style={styles.countdownLabel}>Seconds</span>
                </div>
              </>
            )}
          </div>

          {/* Email capture */}
          {status === "done" ? (
            <p style={styles.successMessage}>
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          ) : (
            <>
              <label style={styles.formLabel} htmlFor="email-input">
                Be first to know
              </label>
              <div style={styles.formRow}>
                <input
                  id="email-input"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  style={styles.formInput}
                />
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  style={styles.formButton}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLButtonElement).style.background =
                      "var(--charcoal)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLButtonElement).style.background =
                      "var(--ink)")
                  }
                >
                  {status === "loading" ? "..." : "Notify me"}
                </button>
              </div>
              <p style={styles.formNote}>
                Early access. No spam. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <ul style={styles.footerLinks}>
          <li>
            <a href="mailto:wearfaint@gmail.com" style={styles.footerLink}>
              Contact
            </a>
          </li>
          <li>
            <a href="#" style={styles.footerLink}>
              Instagram
            </a>
          </li>
          <li>
            <a href="#" style={styles.footerLink}>
              Pinterest
            </a>
          </li>
        </ul>
        <p style={styles.footerCopy}>© 2026 Faint</p>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    gridTemplateColumns: "1fr",
    overflowX: "hidden",
    width: "100%",
  },
  nav: {
    padding: "0.5rem 3rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderBottom: "0.5px solid var(--ash)",
  },
  main: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "4rem 2rem",
  },
  center: {
    maxWidth: "560px",
    width: "100%",
    textAlign: "center",
    padding: "0 1rem",
    boxSizing: "border-box",
  },
  eyebrow: {
    fontFamily: "var(--font-body)",
    fontSize: "11px",
    fontWeight: 400,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: "var(--stone)",
    marginBottom: "2rem",
  },
  dividerDot: {
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    background: "var(--accent)",
    flexShrink: 0,
  },
  headline: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(38px, 7vw, 64px)",
    fontWeight: 300,
    fontStyle: "italic",
    lineHeight: 1.1,
    color: "var(--ink)",
    marginBottom: "1.5rem",
    letterSpacing: "-0.01em",
  },
  subline: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(16px, 2.5vw, 20px)",
    fontWeight: 300,
    color: "var(--stone)",
    lineHeight: 1.6,
    marginBottom: "3rem",
    letterSpacing: "0.02em",
  },
  countdown: {
    display: "flex",
    justifyContent: "center",
    gap: "clamp(1rem, 4vw, 2.5rem)",
    marginBottom: "3.5rem",
    alignItems: "center",
    width: "100%",
  },
  countdownItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.4rem",
  },
  countdownNumber: {
    fontFamily: "var(--font-display)",
    fontSize: "clamp(32px, 5vw, 48px)",
    fontWeight: 300,
    color: "var(--ink)",
    lineHeight: 1,
    minWidth: "2ch",
    textAlign: "center",
  },
  countdownLabel: {
    fontSize: "10px",
    fontWeight: 400,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "var(--stone)",
  },
  countdownSep: {
    fontFamily: "var(--font-display)",
    fontSize: "36px",
    fontWeight: 300,
    color: "var(--ash)",
    lineHeight: 1,
    paddingTop: "4px",
  },
  liveText: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: "22px",
    color: "var(--charcoal)",
  },
  formLabel: {
    fontSize: "12px",
    fontWeight: 400,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--stone)",
    marginBottom: "1rem",
    display: "block",
  },
  formRow: {
    display: "flex",
    flexWrap: "wrap",
    maxWidth: "420px",
    width: "100%",
    margin: "0 auto 1rem",
    border: "0.5px solid var(--ash)",
    background: "var(--warm-white)",
    transition: "border-color 0.2s",
  },
  formInput: {
    flex: 1,
    padding: "0.85rem 1.25rem",
    border: "none",
    background: "transparent",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    fontWeight: 300,
    color: "var(--ink)",
    outline: "none",
    letterSpacing: "0.02em",
  },
  formButton: {
    padding: "0.85rem 1.5rem",
    background: "var(--ink)",
    color: "var(--warm-white)",
    border: "none",
    fontFamily: "var(--font-body)",
    fontSize: "11px",
    fontWeight: 400,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "background 0.2s",
    whiteSpace: "nowrap",
  },
  formNote: {
    fontSize: "11px",
    color: "var(--stone)",
    letterSpacing: "0.04em",
  },
  successMessage: {
    fontFamily: "var(--font-display)",
    fontSize: "18px",
    fontStyle: "italic",
    color: "var(--charcoal)",
    padding: "1rem",
  },
  footer: {
    padding: "1.5rem 3rem",
    borderTop: "0.5px solid var(--ash)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "2rem",
  },
  footerLinks: {
    display: "flex",
    gap: "2rem",
    listStyle: "none",
  },
  footerLink: {
    fontSize: "11px",
    fontWeight: 400,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--stone)",
    textDecoration: "none",
    transition: "color 0.2s",
  },
  footerCopy: {
    fontSize: "11px",
    color: "var(--ash)",
    letterSpacing: "0.06em",
  },
};
