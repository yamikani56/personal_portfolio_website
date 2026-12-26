const PRIVATE_CV_PATH = "/Yamikani-Mnenula-CV.pdf";
const CV_REQUEST_PATH = "/api/cv-request";
const CV_DOWNLOAD_PATH = "/api/cv-download";
const MAX_REQUEST_BODY_LENGTH = 1024;

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

export async function handleCvDownload(request, env) {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Use POST to request the CV." }, 405);
  }

  const requestUrl = new URL(request.url);
  if (request.headers.get("Origin") !== requestUrl.origin) {
    return jsonResponse({ error: "This CV request is not allowed." }, 403);
  }

  const contentType = request.headers.get("Content-Type") ?? "";
  if (
    contentType.split(";")[0].trim().toLowerCase() !== "application/json"
  ) {
    return jsonResponse({ error: "Send the request as JSON." }, 415);
  }

  const declaredLength = Number(request.headers.get("Content-Length") ?? 0);
  if (declaredLength > MAX_REQUEST_BODY_LENGTH) {
    return jsonResponse({ error: "The request is too large." }, 413);
  }

  let body;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_REQUEST_BODY_LENGTH) {
      return jsonResponse({ error: "The request is too large." }, 413);
    }
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "The request body is invalid." }, 400);
  }

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return jsonResponse({ error: "Enter a valid email address." }, 400);
  }
  if (body?.consent !== true) {
    return jsonResponse(
      { error: "Consent is required to record this CV request." },
      400,
    );
  }

  if (
    !env.SUPABASE_URL ||
    !env.SUPABASE_SERVICE_ROLE_KEY ||
    !env.CV_BUCKET
  ) {
    return jsonResponse(
      { error: "CV downloads are not configured yet." },
      503,
    );
  }

  const clientIp = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const rateLimit = await env.CV_REQUEST_LIMITER.limit({ key: clientIp });
  if (!rateLimit.success) {
    return jsonResponse(
      { error: "Too many CV requests. Please try again in a minute." },
      429,
    );
  }

  let cvObject;
  try {
    cvObject = await env.CV_BUCKET.get("Yamikani-Mnenula-CV.pdf");
  } catch (error) {
    console.error("Could not load the private CV from R2.", error);
    return jsonResponse(
      { error: "The CV could not be loaded. Please try again later." },
      500,
    );
  }

  if (
    !cvObject ||
    !cvObject.httpMetadata?.contentType?.includes("application/pdf")
  ) {
    console.error(
      "The private CV object is missing or is not a PDF.",
      Boolean(cvObject),
    );
    return jsonResponse(
      { error: "The CV could not be loaded. Please try again later." },
      500,
    );
  }

  let trackingResponse;
  try {
    trackingResponse = await fetch(
      `${env.SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/cv_downloads`,
      {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ email }),
      },
    );
  } catch (error) {
    console.error("Could not reach Supabase to record the CV request.", error);
    return jsonResponse(
      { error: "The CV request could not be recorded. Please try again later." },
      502,
    );
  }

  if (!trackingResponse.ok) {
    console.error(
      "Supabase rejected the CV request record.",
      trackingResponse.status,
    );
    return jsonResponse(
      { error: "The CV request could not be recorded. Please try again later." },
      502,
    );
  }

  return new Response(cvObject.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Yamikani-Mnenula-CV.pdf"',
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === PRIVATE_CV_PATH || pathname === CV_REQUEST_PATH) {
      return new Response("Not found.", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (pathname === CV_DOWNLOAD_PATH) {
      return handleCvDownload(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
