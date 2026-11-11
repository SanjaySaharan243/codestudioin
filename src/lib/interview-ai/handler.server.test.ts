import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ call: vi.fn(), claims: vi.fn(), rpc: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ auth: { getClaims: mocks.claims }, rpc: mocks.rpc }) }));
vi.mock("./responses.server.ts", () => ({ createResponsesCall: mocks.call }));
import { handleInterview } from "./handler.server";

beforeEach(() => {
  vi.stubEnv("SUPABASE_URL", "https://example.test"); vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-public"); vi.stubEnv("OPENAI_API_KEY", "test-only");
  mocks.claims.mockResolvedValue({ data: { claims: { sub: "test-user" } }, error: null });
  mocks.rpc.mockResolvedValue({ data: true, error: null });
  mocks.call.mockImplementation(() => ({ result: { fullStream: new ReadableStream({ start(controller) { controller.enqueue({ type: "text-start" }); controller.close(); } }) }, response: async () => new Response("ok") }));
});
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });
function request(previousMessages: { role: "user" | "assistant"; content: string }[]) {
  return new Request("http://localhost/api/interview", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer test-session" }, body: JSON.stringify({ candidateName: "Test Candidate", resumeText: "React project", role: "Frontend engineer", category: "mixed", elapsedSeconds: 0, final: false, previousMessages }) });
}
describe("Browser interview question endpoint", () => {
  it("seeds a first-turn request rather than passing an invalid empty prompt", async () => {
    expect((await handleInterview(request([]))).status).toBe(200);
    const args = mocks.call.mock.calls[0];
    expect(args?.[2]).toHaveLength(1);
    expect(args?.[2][0].role).toBe("user");
    expect(args?.[1]).toMatchObject({ baseURL: "https://api.openai.com/v1", model: "gpt-5-mini" });
  });
  it("passes the complete answer transcript unchanged for follow-ups", async () => {
    const transcript = [{ role: "assistant" as const, content: "Explain your project." }, { role: "user" as const, content: "I used React." }];
    await handleInterview(request(transcript));
    expect(mocks.call.mock.calls[0]?.[2]).toEqual(transcript);
  });
  it("does not request AI for a user without interview access", async () => {
    mocks.rpc.mockResolvedValue({ data: false, error: null });
    expect((await handleInterview(request([]))).status).toBe(403);
    expect(mocks.call).not.toHaveBeenCalled();
  });
});