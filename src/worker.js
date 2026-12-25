const CV_OBJECT_KEY = "Yamikani-Mnenula-CV.pdf";
const CV_REQUEST_PATH = "/api/cv-request";
const MAX_REQUEST_BODY_LENGTH = 1024;

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

const toBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(offset, offset + chunkSize),
    );
  }

  return btoa(binary);
};

export async function handleCvRequest(request, env) {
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

  const email =
    typeof body?.email === "string" ? body.email.trim() : "";
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return jsonResponse({ error: "Enter a valid email address." }, 400);
  }

  if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL) {
    return jsonResponse(
      { error: "CV email delivery is not configured yet." },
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
    cvObject = await env.CV_BUCKET.get(CV_OBJECT_KEY);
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

  let cvAttachment;
  try {
    cvAttachment = toBase64(await cvObject.arrayBuffer());
  } catch (error) {
    console.error("Could not read the private CV from R2.", error);
    return jsonResponse(
      { error: "The CV could not be loaded. Please try again later." },
      500,
    );
  }

  let brevoResponse;
  try {
    brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: env.BREVO_SENDER_NAME || "Yamikani Mnenula",
          email: env.BREVO_SENDER_EMAIL,
        },
        to: [{ email }],
        subject: "Yamikani Mnenula's CV",
        textContent:
          "Hello,\n\nThank you for your interest in my CV. I have attached it to this email.\n\nBest regards,\nYamikani Mnenula",
        attachment: [
          {
            name: "Yamikani-Mnenula-CV.pdf",
            content: cvAttachment,
          },
        ],
      }),
    });
  } catch (error) {
    console.error("Could not reach the Brevo API.", error);
    return jsonResponse(
      { error: "The CV email service is temporarily unavailable." },
      502,
    );
  }

  if (!brevoResponse.ok) {
    const errorDetails = await brevoResponse.text();
    console.error(
      "Brevo rejected the CV email request.",
      brevoResponse.status,
      errorDetails,
    );
    return jsonResponse(
      { error: "Brevo could not send the CV. Please try again later." },
      502,
    );
  }

  return jsonResponse({ success: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === `/${CV_OBJECT_KEY}`) {
      return new Response("Not found.", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (pathname === CV_REQUEST_PATH) {
      return handleCvRequest(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
