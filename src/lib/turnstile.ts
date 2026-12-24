const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Asks Cloudflare whether a Turnstile token is real. Any doubt counts as a no. */
export async function verifyTurnstile(token: unknown): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // A missing key should not cost the business its enquiries
    console.warn("TURNSTILE_SECRET_KEY is not set: the contact form is not protected.");
    return true;
  }
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    const result = await res.json();
    if (result.success !== true) {
      console.warn("Turnstile rejected a submission:", result["error-codes"]);
    }
    return result.success === true;
  } catch (error) {
    console.error("Could not reach Turnstile:", error);
    return false;
  }
}
