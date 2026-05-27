import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

// ──────────────────────────────────────────────────────────────
// /api/contact — handle inquiry form submissions
//
// 1. Validate payload (zod)
// 2. Send via Resend
// 3. Return success / error
// ──────────────────────────────────────────────────────────────

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(40).optional().or(z.literal('')),
  vehicle: z.enum(['avtodom', 'prikolica', 'drugo']),
  dimensions: z.string().max(80).optional().or(z.literal('')),
  plan: z.enum(['mesecni', 'mesecni-el', 'letni', 'letni-el']),
  startDate: z.string().optional().or(z.literal('')),
  message: z.string().max(2000).optional().or(z.literal('')),
});

const PLAN_LABEL: Record<string, string> = {
  'mesecni': 'Mesečni — 60 €',
  'mesecni-el': 'Mesečni + elektrika — 70 €',
  'letni': 'Letni — 600 €',
  'letni-el': 'Letni + elektrika — 700 €',
};

const VEHICLE_LABEL: Record<string, string> = {
  'avtodom': 'Avtodom',
  'prikolica': 'Počitniška prikolica',
  'drugo': 'Drugo',
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildHtml(data: z.infer<typeof ContactSchema>): string {
  const rows: [string, string][] = [
    ['Ime', data.name],
    ['E-mail', data.email],
    ['Telefon', data.phone || '—'],
    ['Tip vozila', VEHICLE_LABEL[data.vehicle] || data.vehicle],
    ['Dimenzije', data.dimensions || '—'],
    ['Najem', PLAN_LABEL[data.plan] || data.plan],
    ['Začetek', data.startDate || '—'],
  ];
  const tableRows = rows
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:8px 16px 8px 0;color:#5c7691;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;letter-spacing:0.04em;text-transform:uppercase;vertical-align:top;white-space:nowrap;">${escapeHtml(k)}</td>
          <td style="padding:8px 0;color:#0a1929;font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;font-weight:500;">${escapeHtml(v)}</td>
        </tr>`
    )
    .join('');
  const message = data.message
    ? `<div style="margin-top:24px;padding-top:24px;border-top:1px solid #e6e6e6;">
         <div style="color:#5c7691;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:8px;">Sporočilo</div>
         <div style="color:#0a1929;font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
       </div>`
    : '';

  return `<!doctype html>
<html lang="sl">
<body style="background:#f4efe4;margin:0;padding:32px 16px;font-family:ui-sans-serif,system-ui,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e6e6e6;border-radius:8px;overflow:hidden;">
    <tr>
      <td style="padding:24px 32px;background:#0a1929;color:#ffffff;">
        <div style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#c89968;">shrani-avtodom.si</div>
        <div style="font-size:22px;margin-top:4px;font-weight:400;">Novo povpraševanje</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 32px 32px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;">${tableRows}</table>
        ${message}
        <div style="margin-top:32px;padding-top:24px;border-top:1px solid #e6e6e6;color:#5c7691;font-size:12px;">
          Poslano s spletne strani shrani-avtodom.si · ${new Date().toLocaleString('sl-SI')}
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  // Parse + validate
  let payload: z.infer<typeof ContactSchema>;
  try {
    const json = await req.json();
    payload = ContactSchema.parse(json);
  } catch (err) {
    return NextResponse.json(
      { error: 'invalid_payload', detail: err instanceof Error ? err.message : 'parse error' },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO;
  const bcc = process.env.CONTACT_BCC || undefined;

  if (!apiKey || !from || !to) {
    console.error('[/api/contact] Missing env vars (RESEND_API_KEY / CONTACT_FROM / CONTACT_TO)');
    return NextResponse.json({ error: 'server_misconfigured' }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  try {
    const subject = `Povpraševanje — ${payload.name} · ${PLAN_LABEL[payload.plan] || payload.plan}`;
    const html = buildHtml(payload);

    const { data, error } = await resend.emails.send({
      from,
      to,
      bcc: bcc ? [bcc] : undefined,
      replyTo: payload.email,
      subject,
      html,
    });

    if (error) {
      console.error('[/api/contact] Resend error:', error);
      return NextResponse.json({ error: 'send_failed', detail: error.message }, { status: 502 });
    }

    // Optional: send confirmation to the customer
    try {
      await resend.emails.send({
        from,
        to: payload.email,
        subject: 'Prejeli smo vaše povpraševanje — shrani-avtodom.si',
        html: `<!doctype html><html><body style="font-family:ui-sans-serif,system-ui,sans-serif;background:#f4efe4;padding:32px;">
          <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:8px;padding:32px;">
            <div style="color:#c89968;letter-spacing:0.08em;text-transform:uppercase;font-size:12px;">shrani-avtodom.si</div>
            <h1 style="font-size:24px;margin:8px 0 16px;color:#0a1929;font-weight:400;">Hvala za povpraševanje, ${escapeHtml(payload.name)}.</h1>
            <p style="color:#445;line-height:1.6;">Vaše povpraševanje smo prejeli in se vam bomo oglasili v najkrajšem možnem času, najkasneje pa v 24 urah.</p>
            <p style="color:#445;line-height:1.6;">Če imate vmes vprašanja, nas pokličete na 040 830 500.</p>
            <hr style="border:0;border-top:1px solid #e6e6e6;margin:24px 0;"/>
            <p style="color:#888;font-size:13px;">Lep pozdrav,<br/>ekipa shrani-avtodom.si</p>
          </div>
        </body></html>`,
      });
    } catch (e) {
      console.warn('[/api/contact] confirmation email failed (non-blocking):', e);
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error('[/api/contact] unexpected:', err);
    return NextResponse.json({ error: 'internal' }, { status: 500 });
  }
}
