"use client";
// GDPR cookie banner: nothing but strictly-necessary cookies runs until the
// visitor accepts. Choice is stored in localStorage and broadcast via a
// window event so GoogleAnalytics.jsx (and the footer's "Cookie Settings"
// link) can react without a shared context provider.
import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { T } from "../theme";
import { AnimButton, GhostButton } from "./Buttons";

export const CONSENT_KEY = "cx-cookie-consent";
export const CONSENT_EVENT = "cx-consent-change";

export function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

/** Clears the stored choice and re-opens the banner — used by the footer link. */
export function openCookieSettings() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore (private browsing / storage blocked)
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

const btnStyle = { height: 44, padding: "0 24px", fontSize: 14 };

export function CookieConsent({ t }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => setVisible(!readConsent());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!visible) return null;
  const c = t.cookieBanner;

  return (
    <div
      role="dialog"
      aria-label={c.policyLink}
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 2000,
        maxWidth: 720,
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 16,
        padding: "20px 24px",
        borderRadius: 16,
        background: T.card,
        border: `1px solid ${T.border}`,
        boxShadow: `0 20px 60px rgba(0,0,0,.5), 0 0 40px ${T.accentGlow}`,
      }}
    >
      <p style={{ flex: "1 1 280px", margin: 0, color: T.text, fontSize: 14, lineHeight: 1.6 }}>
        {c.text}{" "}
        <Link to="/cookie-policy" style={{ color: T.accentLight, textDecoration: "underline" }}>
          {c.policyLink}
        </Link>
      </p>
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <GhostButton onClick={() => setConsent("rejected")} style={btnStyle}>
          {c.reject}
        </GhostButton>
        <AnimButton onClick={() => setConsent("accepted")} style={btnStyle}>
          {c.accept}
        </AnimButton>
      </div>
    </div>
  );
}
