'use client';
import { useState } from 'react';

type Item = { q: string; a: React.ReactNode };

const ITEMS: Item[] = [
  {
    q: 'Kje točno se parkirišče nahaja?',
    a: (
      <p>
        Naslov je <strong>Podrečje 60, 1230 Domžale</strong>. Stojimo neposredno ob poslovni enoti Elektro Ljubljana,
        približno 1 kilometer od avtocestnega priključka Domžale.
      </p>
    ),
  },
  {
    q: 'Ali ima parkirišče električne priključke?',
    a: (
      <p>
        Da. Vsako označeno parkirno mesto ima možnost električnega priključka. Najem priključka stane 10 € mesečno dodatno;
        električna energija se obračuna po dejanski porabi po veljavnem ceniku.
      </p>
    ),
  },
  {
    q: 'Ali imate prostor za praznjenje kemičnega stranišča?',
    a: (
      <p>
        Trenutno parkirišče tega prostora nima urejenega. Najbližje mesto za praznjenje je na campingu v Domžalah; po
        dogovoru lahko priporočimo tudi druge možnosti v bližini.
      </p>
    ),
  },
  {
    q: 'Kako je s priključkom za vodo?',
    a: (
      <p>
        Vodni priključki trenutno niso na voljo na parkirnem mestu. Za polnjenje rezervoarjev priporočamo postanek pred
        prihodom oziroma uporabo bližnjih kampov.
      </p>
    ),
  },
  {
    q: 'Ali je parkirišče res varno?',
    a: (
      <p>
        Območje je v celoti ograjeno z 2.1 m visoko varnostno ograjo in nadzorovano zapornico. Vstop je omejen
        izključno na najemnike. Celotna površina je osvetljena in pokrita s sodobnim videonadzornim sistemom, ki snema
        in arhivira posnetke.
      </p>
    ),
  },
  {
    q: 'Lahko do svojega vozila dostopam kadarkoli?',
    a: (
      <p>
        Da, dostop je <strong>24 ur na dan, 365 dni v letu</strong>. Zapornico odklepate s svojim mobilnim telefonom —
        ni dodatnih ključev, kartic ali kod, ki bi se izgubili.
      </p>
    ),
  },
  {
    q: 'Lahko pogodbo prekinem predčasno?',
    a: (
      <p>
        Mesečni najem lahko prekinete kadarkoli z enomesečnim odpovednim rokom. Pri letnem najemu je prekinitev možna v
        dogovoru — preostali znesek vrnemo sorazmerno z obdobjem neuporabe.
      </p>
    ),
  },
  {
    q: 'Kako vas lahko kontaktiram?',
    a: (
      <p>
        Najlažje preko obrazca na tej strani — odgovorimo v 24 urah. Lahko nas tudi pokličete ali nam pišete na e-mail
        (kontakti spodaj v footerju).
      </p>
    ),
  },
];

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq__list">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={'faq__item' + (isOpen ? ' is-open' : '')}>
            <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>{item.q}</span>
              <span className="faq__plus" aria-hidden="true" />
            </button>
            <div className="faq__a">
              <div>{item.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
