// @vitest-environment node
import { vi, test, expect, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

const mockCookieStore = {
  get: vi.fn(),
  set: vi.fn(),
  delete: vi.fn(),
};

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => Promise.resolve(mockCookieStore)),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

const { createSession } = await import("@/lib/auth");

test("createSession sets an httpOnly cookie with a JWT", async () => {
  await createSession("user-1", "test@example.com");

  expect(mockCookieStore.set).toHaveBeenCalledOnce();
  const [name, token, options] = mockCookieStore.set.mock.calls[0];
  expect(name).toBe("auth-token");
  expect(typeof token).toBe("string");
  expect(token.split(".")).toHaveLength(3); // valid JWT format
  expect(options.httpOnly).toBe(true);
  expect(options.path).toBe("/");
});

test("createSession cookie expires in 7 days", async () => {
  const before = Date.now();
  await createSession("user-1", "test@example.com");
  const after = Date.now();

  const options = mockCookieStore.set.mock.calls[0][2];
  const expiresMs = options.expires.getTime();
  const sevenDays = 7 * 24 * 60 * 60 * 1000;

  expect(expiresMs).toBeGreaterThanOrEqual(before + sevenDays - 100);
  expect(expiresMs).toBeLessThanOrEqual(after + sevenDays + 100);
});

test("createSession embeds userId and email in the token", async () => {
  const { jwtVerify } = await import("jose");
  const secret = new TextEncoder().encode("development-secret-key");

  await createSession("user-42", "alice@example.com");
  const token = mockCookieStore.set.mock.calls[0][1];

  const { payload } = await jwtVerify(token, secret);
  expect(payload.userId).toBe("user-42");
  expect(payload.email).toBe("alice@example.com");
});
