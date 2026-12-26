"use client";

import { useEffect } from "react";

// Um evento por intenção, para o GA4 separar contato real de navegação.
const RULES = [
  { event: "whatsapp_click", test: (url) => url.hostname === "wa.me" },
  { event: "email_click", test: (url) => url.protocol === "mailto:" },
  { event: "github_click", test: (url) => url.hostname === "github.com" },
  { event: "npm_click", test: (url) => url.hostname === "www.npmjs.com" },
];

function handleClick(event) {
  if (!(event.target instanceof Element) || typeof window.gtag !== "function") return;

  const anchor = event.target.closest("a[href]");
  if (!anchor) return;

  let url;
  try {
    url = new URL(anchor.href);
  } catch {
    return;
  }

  const rule = RULES.find(({ test }) => test(url));
  if (rule) window.gtag("event", rule.event, { event_label: window.location.pathname });
}

export default function LinkTracking() {
  useEffect(() => {
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
