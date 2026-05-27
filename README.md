# shrani-avtodom.si

Spletna stran za varno hrambo avtodomov in počitniških prikolic v Podrečju pri Domžalah.

Stack: **Next.js 14 (App Router) · React 18 · TypeScript · Resend** (kontaktni obrazec).

---

## Hitri start

```bash
# 1. Namesti odvisnosti
npm install

# 2. Skopiraj okoljske spremenljivke
cp .env.example .env.local

# 3. V .env.local nastavi:
#    - RESEND_API_KEY (https://resend.com/api-keys)
#    - CONTACT_FROM (verificirana domena na Resend, npr. "info@shrani-avtodom.si")
#    - CONTACT_TO (kam naj prihajajo sporočila)

# 4. Razvojni strežnik
npm run dev
```

Stran je dosegljiva na `http://localhost:3000`.

---

## Resend — kako poteka pošiljanje obrazca

1. Uporabnik izpolni obrazec na strani `/` (sekcija `#kontakt`).
2. JS pošlje `POST /api/contact` z JSON payloadom.
3. API ruta (`app/api/contact/route.ts`):
   - validira podatke z `zod`,
   - sestavi HTML e-mail,
   - pošlje na `CONTACT_TO` preko Resend SDK,
   - pošlje še potrditveni mail nazaj uporabniku (`reply-to` mu omogoča enostaven odgovor),
   - vrne `{ ok: true }`.

### Nastavitev Resend

1. Registracija: <https://resend.com>
2. **Dodaj domeno** `shrani-avtodom.si` v Domains → Add Domain.
3. Dodaj SPF/DKIM DNS zapise pri registratorju domene.
4. Po verifikaciji ustvari API ključ in ga shrani v `.env.local`.

> **Pomembno:** Resend dovoljuje pošiljanje samo z verificiranih domen. Brez verifikacije bo `from` zavrnjen.

---

## Struktura projekta

```
app/
├─ layout.tsx        # Globalni layout (fonti, meta)
├─ page.tsx          # Glavna stran
├─ globals.css       # Vsi stili (design system)
└─ api/
   └─ contact/
      └─ route.ts    # Resend integracija
components/          # Razrezana stran (Nav, Hero, Features, Pricing, ...)
public/
└─ images/           # Fotografije parkirišča
```

---

## Deploy

Najlažje na **Vercel**:

```bash
npm i -g vercel
vercel
```

Med deploy procesom v Vercel dashboardu nastavi okoljske spremenljivke iz `.env.example`.

---

## Designerski viri

- **Vizualne variacije:** glej `index.html` (prototip) in Tweaks panel za 3 različne palete (Editorial Navy / Document Cream / Mono Graphite).
- **Tipografije:** Newsreader (display serif), Instrument Sans (UI), JetBrains Mono (števila), Bricolage Grotesque (alt display).
- **Paleta privzeto:** dark navy `#0a1929` + warm brass `#c89968`.

---

## Licenca

© 2026 shrani-avtodom.si — vse pravice pridržane.
