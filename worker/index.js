// Handles the contact form. Everything else on the site is a static file.
// CONTACT_TO (where messages go) is a secret in the Cloudflare dashboard, never in this public repo.
const FROM = { email: 'contact@gointomedicalbilling.com', name: 'Go Into Medical Billing' };
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const line = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);

async function contact(request, env) {
  if (request.method === 'GET') return json(200, { ready: Boolean(env.CONTACT_TO && env.EMAIL) });
  if (request.method !== 'POST') return json(405, { error: 'method' });
  if (request.headers.get('origin') !== new URL(request.url).origin) return json(403, { error: 'origin' });
  if (Number(request.headers.get('content-length') || 0) > 20000) return json(413, { error: 'size' });

  let d;
  try { d = await request.json(); } catch { return json(400, { error: 'format' }); }
  const name = line(d.name, 100), email = line(d.email, 200), topic = line(d.topic, 80), message = String(d.message ?? '').trim().slice(0, 5000);

  // Bots fill the hidden field or submit within two seconds. Tell them it worked and send nothing.
  if (d.website || !(Number(d.seconds) >= 2)) return json(200, { ok: true });
  if (!name || message.length < 10 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) return json(400, { error: 'fields' });

  if (env.LIMIT) {
    const { success } = await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'none' });
    if (!success) return json(429, { error: 'limit' });
  }
  if (!env.CONTACT_TO || !env.EMAIL) return json(503, { error: 'setup' });

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO, from: FROM, replyTo: { email, name },
      subject: `[Go Into Medical Billing] ${topic || 'Message'} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nAbout: ${topic}\n\n${message}\n\n--\nSent from the contact form at gointomedicalbilling.com. Reply to this email to answer them.`,
    });
  } catch (e) {
    console.error('contact form send failed', e.code || '', e.message);
    return json(502, { error: 'send' });
  }
  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    return new URL(request.url).pathname.replace(/\/$/, '') === '/api/contact' ? contact(request, env) : env.ASSETS.fetch(request);
  },
};
