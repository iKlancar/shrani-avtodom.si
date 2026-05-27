'use client';
import { useState } from 'react';

type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; text?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      vehicle: String(fd.get('vehicle') || 'avtodom'),
      dimensions: String(fd.get('dimensions') || '').trim(),
      plan: String(fd.get('plan') || 'letni'),
      startDate: String(fd.get('startDate') || ''),
      message: String(fd.get('message') || '').trim(),
    };

    if (!payload.name || !payload.email) {
      setStatus({ kind: 'error', text: 'Prosimo, izpolnite ime in e-mail.' });
      return;
    }
    if (!fd.get('gdpr')) {
      setStatus({ kind: 'error', text: 'Za nadaljevanje potrdite politiko zasebnosti.' });
      return;
    }

    setStatus({ kind: 'sending' });

    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!r.ok) {
        const detail = await r.json().catch(() => ({}));
        throw new Error(detail?.error || 'send failed');
      }

      form.reset();
      setStatus({ kind: 'success', text: '✓ Sporočilo poslano. Odgovorimo v 24 urah.' });
    } catch (err) {
      setStatus({
        kind: 'error',
        text: 'Napaka pri pošiljanju. Poskusite znova ali nas pokličite.',
      });
    }
  }

  const statusClass =
    'form__status' +
    (status.kind === 'success' ? ' is-success' : status.kind === 'error' ? ' is-error' : '');

  return (
    <form className="contact__form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="f-name">Ime in priimek</label>
          <input id="f-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="f-email">E-mail</label>
          <input id="f-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Telefon</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="f-vehicle">Tip vozila</label>
          <select id="f-vehicle" name="vehicle" defaultValue="avtodom">
            <option value="avtodom">Avtodom</option>
            <option value="prikolica">Počitniška prikolica</option>
            <option value="drugo">Drugo</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-dim">Dimenzije (D × Š × V)</label>
          <input id="f-dim" name="dimensions" type="text" placeholder="npr. 7.0 × 2.3 × 3.0 m" />
        </div>
        <div className="field">
          <label htmlFor="f-plan">Želen tip najema</label>
          <select id="f-plan" name="plan" defaultValue="letni">
            <option value="mesecni">Mesečni — 60 €</option>
            <option value="mesecni-el">Mesečni + elektrika — 70 €</option>
            <option value="letni">Letni — 600 €</option>
            <option value="letni-el">Letni + elektrika — 700 €</option>
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="f-date">Datum začetka najema</label>
          <input id="f-date" name="startDate" type="date" />
        </div>
        <div className="field field--full">
          <label htmlFor="f-msg">Sporočilo</label>
          <textarea id="f-msg" name="message" rows={4} placeholder="Karkoli dodatnega, kar naj vemo …"></textarea>
        </div>
        <div className="field field--check">
          <input id="f-gdpr" name="gdpr" type="checkbox" required />
          <label htmlFor="f-gdpr">
            Strinjam se z obdelavo osebnih podatkov za namen obravnave povpraševanja.{' '}
            <a href="#">Politika zasebnosti</a>
          </label>
        </div>
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary form__submit" disabled={status.kind === 'sending'}>
          <span className="form__submit-label">
            {status.kind === 'sending' ? 'Pošiljanje …' : 'Pošlji povpraševanje'}
          </span>
          <span className="btn__arrow" aria-hidden="true">→</span>
        </button>
        <span className={statusClass}>{status.text}</span>
      </div>
    </form>
  );
}
