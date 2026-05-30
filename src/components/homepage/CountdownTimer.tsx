import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

function getExpiry(): number {
  const stored = localStorage.getItem("cs-pricing-expiry");
  if (stored) {
    const ts = parseInt(stored, 10);
    if (ts > Date.now()) return ts;
  }
  const newExpiry = Date.now() + 72 * 60 * 60 * 1000;
  localStorage.setItem("cs-pricing-expiry", String(newExpiry));
  return newExpiry;
}

export function CountdownTimer() {
  return null;
}

export function MoneyBackBadge() {
  return null;
}
