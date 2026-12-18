const getConfig = () => ({
  url: process.env.SUPABASE_URL?.replace(/\/$/, ""),
  key: process.env.SUPABASE_SERVICE_ROLE_KEY,
});

export async function supabaseRest(path: string, init: RequestInit = {}) {
  const { url, key } = getConfig();
  if (!url || !key) throw new Error("REGISTRATION_SERVICE_NOT_CONFIGURED");
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  headers.set("Authorization", `Bearer ${key}`);
  headers.set("Content-Type", "application/json");
  return fetch(`${url}/rest/v1/${path}`, { ...init, headers, cache: "no-store" });
}

export async function sendConfirmationEmail(to: string, subject: string, body: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.DCLN_FROM_EMAIL;
  if (!apiKey || !from) return false;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, text: body }),
  });
  return response.ok;
}
