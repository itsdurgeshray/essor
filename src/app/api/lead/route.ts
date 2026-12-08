// Receives qualifier submissions and forwards them to LEAD_WEBHOOK_URL (CRM, Zapier, Make, Slack...).
// Without that env var the lead is still logged in the server logs so nothing is silently lost.
export async function POST(req: Request) {
  let lead: Record<string, unknown>;
  try { lead = await req.json(); } catch { return Response.json({ ok: false, error: 'bad_json' }, { status: 400 }); }
  const required = ['name', 'email', 'phone', 'firm', 'site', 'city', 'competitors'];
  if (required.some((k) => typeof lead[k] !== 'string' || !(lead[k] as string).trim())) {
    return Response.json({ ok: false, error: 'missing_fields' }, { status: 422 });
  }
  const payload = { ...lead, receivedAt: new Date().toISOString(), source: 'essor-landing' };
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => null);
    if (!res || !res.ok) return Response.json({ ok: false, error: 'forward_failed' }, { status: 502 });
  } else {
    console.warn('[essor] LEAD_WEBHOOK_URL not set; lead logged only', payload);
  }
  return Response.json({ ok: true });
}
