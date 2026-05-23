import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";

export const AISignInGuard = ({ children }: { children: React.ReactNode }) => children;

export const AISignInPrompt = ({ feature }: { feature: string }) => (
  <div className="glass-card rounded-2xl p-8 text-center">
    <LogIn className="w-10 h-10 text-primary mx-auto mb-3" />
    <h3 className="font-display font-bold text-xl text-foreground mb-2">
      Sign in to use {feature}
    </h3>
    <p className="text-sm text-muted-foreground mb-5">
      Free to use — sign in takes 10 seconds with Google.
    </p>
    <Link to="/auth" className="inline-flex items-center gap-2 btn-gradient-neon px-6 py-3 rounded-full text-white font-bold">
      Sign in to continue →
    </Link>
  </div>
);

export interface AIErrorState {
  message: string;
  requestId?: string;
  status?: number;
}

export function makeRequestId() {
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function readErrorFromResponse(resp: Response, requestId: string): Promise<AIErrorState> {
  let bodyMessage = "";
  try {
    const data = await resp.json();
    bodyMessage = data?.error || data?.message || JSON.stringify(data);
  } catch {
    try { bodyMessage = await resp.text(); } catch { /* ignore */ }
  }
  const friendly = {
    401: "You need to sign in again.",
    402: "AI credits exhausted. Please contact support.",
    429: "Too many requests — wait a minute and retry.",
    500: "AI service error. Please retry.",
    503: "AI service is configuring. Please retry in a moment.",
  }[resp.status] || `Request failed (${resp.status})`;
  return {
    message: bodyMessage ? `${friendly} — ${bodyMessage.slice(0, 200)}` : friendly,
    status: resp.status,
    requestId,
  };
}
