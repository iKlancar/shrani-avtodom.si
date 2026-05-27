import Nav from '@/components/Nav';
import FaqList from '@/components/FaqList';
import GalleryGrid from '@/components/GalleryGrid';
import ContactForm from '@/components/ContactForm';

export default function Page() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero" id="top" data-screen-label="01 Hero">
        <div className="hero__bg">
          {/* Drop hero.mp4 (or .webm) into /public/videos to enable the looping
              drone clip. Until then, browser falls back to the poster image. */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-render.png"
            className="hero__video"
          >
            <source src="/videos/hero-v2.mp4" type="video/mp4" />
            <source src="/videos/hero-v2.webm" type="video/webm" />
          </video>
        </div>
        <div className="container hero__inner">
          <a className="eyebrow hero__eyebrow" href="#lokacija">Podrečje 60 · Domžale · 1 km do avtoceste</a>
          <h1 className="display hero__title">
            Varna hramba<br />
            <em><b>avtodomov</b></em> in prikolic.
          </h1>
          <p className="hero__sub">
            Ograjeno parkirišče z videonadzorom, neprekinjenim dostopom in električnim priključkom. Vaše vozilo na
            zanesljivem mestu — pripravljeno, ko je čas za naslednjo pot.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#kontakt">
              Rezerviraj prostor <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#lokacija">Oglej si lokacijo</a>
          </div>
          <div className="hero__strip">
            <div>
              <span className="hero__stat-num">2.1<span style={{ fontSize: '0.6em', color: 'rgba(255,255,255,0.6)' }}>m</span></span>
              <span className="hero__stat-lbl">Varnostna ograja</span>
            </div>
            <div>
              <span className="hero__stat-num">24<span style={{ fontSize: '0.6em', color: 'rgba(255,255,255,0.6)' }}>/7</span></span>
              <span className="hero__stat-lbl">Dostop z mobilnikom</span>
            </div>
            <div>
              <span className="hero__stat-num">HD</span>
              <span className="hero__stat-lbl">Videonadzor</span>
            </div>
            <div>
              <span className="hero__stat-num">1<span style={{ fontSize: '0.6em', color: 'rgba(255,255,255,0.6)' }}>km</span></span>
              <span className="hero__stat-lbl">Do priključka Domžale</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features section-pad" id="prednosti" data-screen-label="02 Prednosti">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">
              Zgrajeno za<br />
              <em style={{ color: 'var(--accent)', fontStyle: 'italic', fontWeight: 300 }}>zaupanje</em>.
            </h2>
            <p className="section-head__lede">
              Hramba ni samo prostor. Je infrastruktura, ki skrbi za vašo investicijo, ko je niste tam — varovana,
              osvetljena in dostopna takrat, ko jo potrebujete.
            </p>
          </div>

          <div className="features__grid">
            <Feature num="01 / Varnost" title={<>Ograja 2.1 metra<br />z nadzorovanim vhodom</>}
              body="Celotno parkirišče je zavarovano z dvigajočo se varnostno ograjo in zapornico s kontrolo dostopa. Vstop imajo izključno najemniki — brez izjem, brez naključnih obiskovalcev."
              photo="/images/parkirisce-19.webp" photoAlt="Varnostna ograja in zapornica"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z" /></svg>}
            />
            <Feature num="02 / Videonadzor" title={<>Stalen videonadzor<br />in osvetljenost</>}
              body="Sodoben videonadzorni sistem pokriva celotno površino dan in noč. Osvetlitev se prilagaja gibanju — vaše vozilo je vidno, varovano in dokumentirano ves čas hrambe."
              photo="/images/parkirisce-13.webp" photoAlt="Videonadzorna kamera na strehi"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="6" width="14" height="12" rx="1" /><path d="m17 10 4-2v8l-4-2z" /></svg>}
            />
            <Feature num="03 / Dostop" title={<>Neprekinjen dostop<br />vse dni v letu</>}
              body="Do svojega vozila pridete kadarkoli — ob 10:00 dopoldan ali sredi noči, brez najav. Zapornico odpirate s svojim mobilnim telefonom. 365 dni v letu, brez izjem."
              photo="/images/parkirisce-09.webp" photoAlt="Osvetljen prostor s senzorjem"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>}
            />
            <Feature num="04 / Priključki" title={<>Električni priključek<br />na vsakem parkirnem mestu</>}
              body="Po želji izberete parkirno mesto z električnim priključkom. Akumulator ostane poln, hladilnik tih, vozilo pa pripravljeno za odhod. Elektrika se obračuna po dejanski porabi."
              photo="/images/parkirisce-12.webp" photoAlt="Električni priključek na zidu"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>}
            />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process section-pad" data-screen-label="03 Proces">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Postopek najema<br />v štirih korakih.</h2>
            <p className="section-head__lede">Od prvega sporočila do prevzema ključa običajno mine manj kot 48 ur. Brez podpisov na licu mesta, brez papirja.</p>
          </div>
          <div className="process__steps">
            <Step num="01 — Stik" title="Pošljete povpraševanje" body="Izpolnite obrazec ali nas pokličete. Povejte tip vozila, dimenzije in želen čas najema." />
            <Step num="02 — Ponudba" title="Pripravimo ponudbo" body="V 24 urah pošljemo prilagojeno ponudbo z razpoložljivimi parkirnimi mesti in pogoji najema." />
            <Step num="03 — Pogodba" title="Podpis na daljavo" body="Pogodbo podpišete elektronsko. Po plačilu prejmete dostopne podatke za mobilno aplikacijo." />
            <Step num="04 — Prevzem" title="Pripeljete in parkirate" body="Pridete, ko vam ustreza. Vaše parkirno mesto je označeno. Vozilo je takoj v sistemu nadzora." />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section-pad" id="galerija" data-screen-label="04 Galerija">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Parkirišče<br />na fotografijah.</h2>
            <p className="section-head__lede">Posnetki z drona in tal — natančen vpogled v prostor, infrastrukturo in okolico. Tako, kot je v živo.</p>
          </div>
          <GalleryGrid />
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing section-pad" id="cenik" data-screen-label="05 Cenik">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Pregleden cenik,<br />brez drobnega tiska.</h2>
            <p className="section-head__lede">Dve obliki najema — mesečno ali letno. Vsako lahko prekinete kadarkoli. Z električnim priključkom ali brez.</p>
          </div>

          <div className="pricing__grid">
            <PlanCard
              type="Najem · prožno"
              title="Mesečni najem"
              amount="60" per="/ mesec"
              note="Brez električnega priključka · pogodba prekinjena kadarkoli"
              option={{ title: 'Z električnim priključkom', sub: 'elektrika po porabi', price: '70 €', priceSub: '/mes' }}
              features={[
                ['Označeno parkirno mesto na ograjenem območju', false],
                ['Mobilni dostop 24/7', false],
                ['Videonadzor in osvetljenost', false],
                ['Enkratna registracija nove stranke: 25 €', 'dim'],
              ]}
              cta={{ label: 'Izberi mesečni najem →', primary: false }}
            />

            <PlanCard
              featured
              type="Najem · letno"
              title="Letni najem"
              amount="600" per="/ leto"
              note="Brez električnega priključka · brez registracije · 2 meseca podarjena"
              option={{ title: 'Z električnim priključkom', sub: 'elektrika po porabi', price: '700 €', priceSub: '/leto' }}
              features={[
                [<><strong>Dva meseca brezplačno</strong> — plačate 10, dobite 12</>, false],
                [<><strong>Brez stroška registracije</strong> (prihranek 25 €)</>, false],
                ['Fiksno parkirno mesto za celotno obdobje', false],
                ['Mobilni dostop 24/7, videonadzor', false],
              ]}
              cta={{ label: 'Izberi letni najem →', primary: true }}
            />
          </div>

          <p className="pricing__footnote">
            Cene vključujejo DDV. Elektrika se v primeru priključka obračuna po dejanski porabi po veljavnem ceniku Elektro Ljubljana.
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section className="location section-pad" id="lokacija" data-screen-label="06 Lokacija">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Tik ob avtocesti,<br />na mirni lokaciji pri Domžalah.</h2>
            <p className="section-head__lede">Strateška lokacija med Ljubljano in Kamnikom — dovolj blizu, da pridete v 15 minutah, dovolj proč, da je vozilo na miru.</p>
          </div>

          <div className="location__grid">
            <div className="location__info">
              <dl>
                <div>
                  <dt>Naslov</dt>
                  <dd className="location__address">Podrečje 60<br />1230 Domžale, Slovenija</dd>
                </div>
              </dl>

              <p style={{ color: 'var(--ink-dim)', fontSize: 15, lineHeight: 1.55, maxWidth: '50ch', marginTop: 24 }}>
                Parkirišče leži ob poslovni enoti Elektro Ljubljana, v neposredni bližini avtocestnega priključka. Dostop je urejen po asfaltirani cesti, primerni za vozila vseh dimenzij.
              </p>

              <div className="location__dist-grid">
                <Distance num="1" unit="km" label={<>do priključka<br />Domžale (AC A1)</>} />
                <Distance num="2" unit="km" label={<>do centra<br />Domžal</>} />
                <Distance num="10" unit="km" label={<>do centra<br />Kamnika</>} />
                <Distance num="18" unit="km" label={<>do centra<br />Ljubljane</>} />
              </div>

              <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a className="btn btn--primary" href="https://www.google.com/maps/search/?api=1&query=Podre%C4%8Dje+60+Dom%C5%BEale" target="_blank" rel="noopener">Odpri v Google Maps →</a>
                <a className="btn btn--ghost" href="https://maps.apple.com/?q=Podre%C4%8Dje+60+Dom%C5%BEale" target="_blank" rel="noopener">Apple Maps</a>
              </div>
            </div>

            <div className="location__map">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=14.580%2C46.136%2C14.620%2C46.156&layer=mapnik&marker=46.1462%2C14.6005"
                loading="lazy"
                title="Zemljevid parkirišča Podrečje 60, Domžale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner" data-screen-label="07 CTA">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Pripravljeni rezervirati svoj prostor?</h2>
            <p className="cta-banner__sub">Mesto za vaš avtodom ali prikolico ostane vaše, dokler ga potrebujete. Brez vezav, brez skritih stroškov.</p>
          </div>
          <div className="cta-banner__side">
            <a className="btn btn--ghost" href="#kontakt">Pošljite povpraševanje →</a>
            <a className="btn btn--ghost" href="tel:+38640830500">Pokličite: 040 830 500</a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews section-pad" data-screen-label="08 Mnenja">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Kaj pravijo<br />naši najemniki.</h2>
            <p className="section-head__lede">Mnenja so anonimizirana na željo strank. Polne reference pošljemo na zahtevo.</p>
          </div>
          <div className="reviews__grid">
            <Review initial="M" name="Matej K." meta="Najemnik · letni · Adria Twin 640"
              body="Avtodom sem hranil na različnih mestih po Sloveniji. Tukaj prvič vem, da ne bom našel praske, ko ga pridem iskat. Vidno, dosegljivo, mirno." />
            <Review initial="T" name="Tanja R." meta="Najemnica · letni z elektriko · Hymer ML-T"
              body="Pred odhodom pridem zvečer, napolnim hladilnik, zjutraj pa vozim. Z mobilnim odklepanjem zapornice je banalno enostavno. Točno, kar potrebujem." />
            <Review initial="P" name="Primož S." meta="Najemnik · mesečni · Knaus Sport prikolica"
              body="Selil sem se iz drugega parkirišča, ker je bilo nepregledno. Tukaj me je prepričala kombinacija ograje, kamer in tega, da je vsako parkirno mesto označeno." />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq section-pad" id="faq" data-screen-label="09 FAQ">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Pogosta<br />vprašanja.</h2>
            <p className="section-head__lede">Tisto, kar nas najemniki najpogosteje sprašujejo — zbrano na enem mestu. Če odgovora ni tukaj, pošljite sporočilo.</p>
          </div>
          <FaqList />
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-pad" id="kontakt" data-screen-label="10 Kontakt">
        <div className="container">
          <div className="section-head">
            <h2 className="display section-head__title">Pošljite<br />povpraševanje.</h2>
            <p className="section-head__lede">Odgovorimo običajno v nekaj urah, najkasneje v 24. Brez prodajnih klicev — povemo, kaj je prosto in po kakšni ceni.</p>
          </div>

          <div className="contact__grid">
            <ContactForm />

            <aside className="contact__side">
              <dl>
                <div>
                  <dt>Telefon</dt>
                  <dd><a href="tel:+38640830500">040 830 500</a></dd>
                  <p className="contact__side-sub">Pon–Pet · 8:00–18:00</p>
                </div>
                <div>
                  <dt>E-mail</dt>
                  <dd><a href="mailto:info@shrani-avtodom.si">info@shrani-avtodom.si</a></dd>
                  <p className="contact__side-sub">Odgovor v 24 urah</p>
                </div>
                <div>
                  <dt>Naslov</dt>
                  <dd>Podrečje 60<br />1230 Domžale</dd>
                  <p className="contact__side-sub">Vstop samo z rezervacijo</p>
                </div>
              </dl>

              <div className="contact__hours">
                <div className="contact__hours-title">Trenutno na voljo</div>
                <p className="contact__hours-text">Prostih je nekaj mest. Letne pogodbe rezerviramo po vrstnem redu prejetih povpraševanj.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <div className="footer__brand">shrani-avtodom<span style={{ color: 'var(--ink-faint)' }}>.si</span></div>
              <p className="footer__tag">Varna hramba avtodomov in počitniških prikolic v Podrečju pri Domžalah. Neprekinjen dostop, ograja, videonadzor.</p>
            </div>
            <div className="footer__col">
              <p className="footer__col-title">Stran</p>
              <a href="#prednosti">Prednosti</a>
              <a href="#cenik">Cenik</a>
              <a href="#lokacija">Lokacija</a>
              <a href="#galerija">Galerija</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="footer__col">
              <p className="footer__col-title">Kontakt</p>
              <a href="tel:+38640830500">040 830 500</a>
              <a href="mailto:info@shrani-avtodom.si">info@shrani-avtodom.si</a>
              <p>Podrečje 60, 1230 Domžale</p>
            </div>
            <div className="footer__col">
              <p className="footer__col-title">Pravno</p>
              <a href="#">Politika zasebnosti</a>
              <a href="#">Splošni pogoji</a>
              <a href="#">Piškotki</a>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 shrani-avtodom.si · Vse pravice pridržane</span>
            <span className="mono">made in Domžale</span>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ──────────────────────────────────────────────────────────
   Local presentational helpers — small enough to inline
   ────────────────────────────────────────────────────────── */

function Feature({ num, title, body, photo, photoAlt, icon }: {
  num: string; title: React.ReactNode; body: string;
  photo: string; photoAlt: string; icon: React.ReactNode;
}) {
  return (
    <article className="feature">
      <div><span className="feature__num">{num}</span></div>
      <div>
        <div className="feature__icon" aria-hidden="true">{icon}</div>
        <h3 className="feature__title">{title}</h3>
        <p className="feature__body">{body}</p>
      </div>
      <div className="feature__photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={photoAlt} loading="lazy" />
      </div>
    </article>
  );
}

function Step({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <article className="step">
      <span className="step__num">{num}</span>
      <h3 className="step__title">{title}</h3>
      <p className="step__body">{body}</p>
    </article>
  );
}

function Distance({ num, unit, label }: { num: string; unit: string; label: React.ReactNode }) {
  return (
    <div className="dist">
      <span className="dist__num mono">{num}<span style={{ fontSize: '0.5em', opacity: 0.7 }}>{unit}</span></span>
      <span className="dist__lbl">{label}</span>
    </div>
  );
}

function Review({ initial, name, meta, body }: { initial: string; name: string; meta: string; body: string }) {
  return (
    <article className="review">
      <span className="review__quote-mark" aria-hidden="true">&ldquo;</span>
      <p className="review__body">{body}</p>
      <div className="review__author">
        <div className="review__avatar">{initial}</div>
        <div>
          <div className="review__name">{name}</div>
          <div className="review__meta">{meta}</div>
        </div>
      </div>
    </article>
  );
}

type FeatureLine = [React.ReactNode, false | 'dim'];
function PlanCard({ featured, type, title, amount, per, note, option, features, cta }: {
  featured?: boolean;
  type: string; title: string;
  amount: string; per: string;
  note: string;
  option: { title: string; sub: string; price: string; priceSub: string };
  features: FeatureLine[];
  cta: { label: string; primary: boolean };
}) {
  return (
    <div className={'plan' + (featured ? ' plan--featured' : '')}>
      {featured && <span className="plan__badge">Najugodneje</span>}
      <span className="plan__type">{type}</span>
      <h3 className="plan__title">{title}</h3>

      <div className="plan__price">
        <span className="plan__price-amt">{amount}</span>
        <span className="plan__price-cur">€</span>
        <span className="plan__price-per">{per}</span>
      </div>
      <p className="plan__note">{note}</p>

      <div className="plan__option">
        <span>
          <strong>{option.title}</strong>
          <br />
          <span style={{ color: 'var(--ink-dim)', fontSize: 12 }}>{option.sub}</span>
        </span>
        <span className="plan__option-price">
          {option.price}
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-dim)' }}>{option.priceSub}</span>
        </span>
      </div>

      <div className="plan__divider" />

      <ul className="plan__list">
        {features.map((f, i) => (
          <li key={i} style={f[1] === 'dim' ? { color: 'var(--ink-faint)' } : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
              style={f[1] === 'dim' ? { color: 'var(--ink-faint)' } : undefined}>
              {f[1] === 'dim'
                ? <circle cx="12" cy="12" r="9" />
                : <path d="m5 12 5 5L20 7" />
              }
            </svg>
            <span>{f[0]}</span>
          </li>
        ))}
      </ul>

      <a className={'btn ' + (cta.primary ? 'btn--primary' : 'btn--ghost') + ' plan__cta'} href="#kontakt">{cta.label}</a>
    </div>
  );
}
