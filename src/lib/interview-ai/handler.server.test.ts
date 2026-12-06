import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  claims: vi.fn(), rpc: vi.fn(), streamText: vi.fn(), google: vi.fn(),
}));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ auth: { getClaims: mocks.claims }, rpc: mocks.rpc }) }));
vi.mock("@ai-sdk/google", () => ({ createGoogleGenerativeAI: () => mocks.google }));
vi.mock("ai", async importOriginal => ({ ...await importOriginal<typeof import("ai")>(), streamText: mocks.streamText }));
import { fallbackText, handleInterview } from "./handler.server";

beforeEach(() => {
  vi.stubEnv("SUPABASE_URL", "https://example.test");
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-public");
  vi.stubEnv("GEMINI_API_KEY", "test-only");
  vi.stubEnv("OPENAI_API_KEY", "");
  mocks.claims.mockResolvedValue({ data: { claims: { sub: "test-user" } }, error: null });
  mocks.rpc.mockResolvedValue({ data: true, error: null });
  mocks.google.mockReturnValue("gemini-test-model");
  mocks.streamText.mockImplementation(() => ({
    fullStream: new ReadableStream({ start(controller) { controller.enqueue({ type: "text-start" }); controller.close(); } }),
    toUIMessageStreamResponse: () => new Response("ok"),
  }));
});
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); vi.restoreAllMocks(); });

function request(previousMessages: { role: "user" | "assistant"; content: string }[], category = "mixed", final = false) {
  return new Request("http://localhost/api/interview", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer test-session" },
    body: JSON.stringify({ candidateName: "Test Candidate", resumeText: "React project", role: "Frontend engineer", category, elapsedSeconds: 0, final, previousMessages }),
  });
}

describe("Browser interview question endpoint", () => {
  it("uses Gemini 2.5 Flash and seeds a first-turn request", async () => {
    expect((await handleInterview(request([]))).status).toBe(200);
    expect(mocks.google).toHaveBeenCalledWith("gemini-2.5-flash");
    const args = mocks.streamText.mock.calls[0]?.[0];
    expect(args.messages).toHaveLength(1);
    expect(args.messages[0].role).toBe("user");
    expect(args.model).toBe("gemini-test-model");
    expect(args.maxRetries).toBe(0);
  });

  it("passes the complete answer transcript unchanged for follow-ups", async () => {
    const transcript = [{ role: "assistant" as const, content: "Explain your project." }, { role: "user" as const, content: "I used React." }];
    await handleInterview(request(transcript));
    expect(mocks.streamText.mock.calls[0]?.[0].messages).toEqual(transcript);
  });

  it("does not request AI for a user without interview access", async () => {
    mocks.rpc.mockResolvedValue({ data: false, error: null });
    expect((await handleInterview(request([]))).status).toBe(403);
    expect(mocks.streamText).not.toHaveBeenCalled();
  });

  it("returns a playable fallback question when Gemini is unavailable", async () => {
    mocks.streamText.mockImplementation(() => { throw new Error("provider unavailable"); });
    const response = await handleInterview(request([]));
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Welcome to your CodeStudio mock interview");
  });

  it("returns a clear configuration error without calling a provider", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    expect((await handleInterview(request([]))).status).toBe(500);
    expect(mocks.streamText).not.toHaveBeenCalled();
  });
});

describe("Interview fallback bank", () => {
  it("uses a behavioral question for a behavioral round", () => {
    expect(fallbackText(false, 0, "behavioral")).toContain("difficult bug");
  });

  it("explains when final AI scoring is unavailable", () => {
    expect(fallbackText(true, 8, "mixed")).toContain("Detailed AI scoring is temporarily unavailable");
  });
});
