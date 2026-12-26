import { afterEach, describe, expect, it, vi } from "vitest";
import worker, { handleCvDownload } from "./worker.js";

const pdfBytes = new TextEncoder().encode("%PDF-test");

const makeRequest = (
  payload,
  origin = "https://portfolio.example",
  method = "POST",
) =>
  new Request("https://portfolio.example/api/cv-download", {
    method,
    headers:
      method === "POST"
        ? { Origin: origin, "Content-Type": "application/json" }
        : { Origin: origin },
    ...(method === "POST" ? { body: JSON.stringify(payload) } : {}),
  });

const makeEnv = () => ({
  SUPABASE_URL: "https://supabase.example/",
  SUPABASE_SERVICE_ROLE_KEY: "test-service-key",
  CV_REQUEST_LIMITER: { limit: vi.fn(async () => ({ success: true })) },
  CV_BUCKET: {
    get: vi.fn(async (key) => {
      expect(key).toBe("Yamikani-Mnenula-CV.pdf");
      return {
        httpMetadata: { contentType: "application/pdf" },
        body: new Blob([pdfBytes]).stream(),
      };
    }),
  },
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("CV download endpoint", () => {
  it("requires a same-origin request and explicit consent", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const env = makeEnv();

    const crossOriginResponse = await handleCvDownload(
      makeRequest(
        { email: "person@example.com", consent: true },
        "https://untrusted.example",
      ),
      env,
    );
    const noConsentResponse = await handleCvDownload(
      makeRequest({ email: "person@example.com", consent: false }),
      env,
    );

    expect(crossOriginResponse.status).toBe(403);
    expect(noConsentResponse.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(env.CV_BUCKET.get).not.toHaveBeenCalled();
  });

  it("records the email before streaming the private PDF", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await handleCvDownload(
      makeRequest({ email: "person@example.com", consent: true }),
      makeEnv(),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/pdf");
    expect(
      new Uint8Array(await response.arrayBuffer()),
    ).toEqual(pdfBytes);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://supabase.example/rest/v1/cv_downloads",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ email: "person@example.com" }),
      }),
    );
  });

  it("does not serve the CV when the tracking insert fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("database unavailable", { status: 500 })),
    );

    const response = await handleCvDownload(
      makeRequest({ email: "person@example.com", consent: true }),
      makeEnv(),
    );

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({
      error: "The CV request could not be recorded. Please try again later.",
    });
  });

  it("keeps direct CV and retired request URLs unavailable", async () => {
    const env = {
      ASSETS: { fetch: vi.fn(async () => new Response("asset")) },
    };

    const directCvResponse = await worker.fetch(
      new Request("https://portfolio.example/Yamikani-Mnenula-CV.pdf"),
      env,
    );
    const retiredRouteResponse = await worker.fetch(
      new Request("https://portfolio.example/api/cv-request"),
      env,
    );

    expect(directCvResponse.status).toBe(404);
    expect(retiredRouteResponse.status).toBe(404);
    expect(env.ASSETS.fetch).not.toHaveBeenCalled();
  });
});
