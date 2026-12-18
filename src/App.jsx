import { BUSINESS, ROUTES, FLEET, SERVICES, FAQS, PHOTOS, waLink } from './config';
import { PhoneIcon, WhatsAppIcon, CheckIcon, MailIcon, ChevronIcon } from './components/Icons';
import BookingForm from './components/BookingForm';
import Photo from './components/Photo';
import Vehicle from './components/Vehicle';

const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
const h2 = 'condensed text-4xl font-extrabold leading-[.95] tracking-tight sm:text-5xl';

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-white">
      <span className="grid size-10 place-items-center rounded-xl bg-white text-[17px] font-extrabold text-maroon">A</span>
      <span className="text-lg font-extrabold leading-none tracking-tight">
        Arihant<span className="block text-[13px] font-medium tracking-normal text-white/75">Taxi Service</span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-maroon">
      <div className={`${wrap} flex h-[76px] items-center justify-between`}>
        <Logo />
        <nav className="hidden items-center gap-8 text-[15px] font-medium text-white/85 md:flex" aria-label="Main">
          <a href="#fleet" className="hover:text-white">Fleet</a>
          <a href="#routes" className="hover:text-white">Routes</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#book" className="hover:text-white">Get a fare</a>
        </nav>
        <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-maroon hover:bg-snow">
          <PhoneIcon className="size-4" />
          <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  );
}

const THUMBS = [
  { id: 'dzire', label: 'Sedan' },
  { id: 'ertiga', label: 'Ertiga' },
  { id: 'innova', label: 'Innova' },
  { id: 'tempo', label: 'Tempo' },
  { id: 'urbania', label: 'Urbania' },
];

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative overflow-hidden bg-maroon pb-28 text-white sm:pb-32">
        <div aria-hidden="true" className="absolute -right-40 bottom-0 size-[440px] rounded-full bg-saffron sm:size-[620px] lg:-right-40 lg:bottom-auto lg:top-0 lg:size-[720px]" />
        <div aria-hidden="true" className="absolute right-24 top-36 hidden size-[400px] rounded-full border-2 border-dashed border-white/40 lg:block" />
        <div className={`${wrap} relative grid items-center gap-12 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-8`}>
          <div className="relative z-10">
            <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-bold text-maroon">Chandigarh, Mohali and Panchkula</p>
            <h1 className="condensed mt-6 text-[3.25rem] font-extrabold leading-[0.95] sm:text-7xl lg:text-[5.25rem]">
              Ride to the hills in comfort
            </h1>
            <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-white/85">
              Urbania, Tempo Traveller, Innova and sedans with experienced hill drivers. Airport drops, local hire and outstation trips.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2.5 rounded-xl bg-saffron px-6 py-4 font-bold text-ink shadow-[0_14px_28px_-14px_rgba(0,0,0,.5)] hover:brightness-105">
                <PhoneIcon className="size-5" /> Call {BUSINESS.phoneDisplay}
              </a>
              <a href={waLink('Hi, I want to book a taxi.')} target="_blank" rel="noopener" className="flex items-center gap-2.5 rounded-xl border-2 border-white px-6 py-[14px] font-bold text-white hover:bg-white hover:text-maroon">
                <WhatsAppIcon className="size-5" /> WhatsApp us
              </a>
            </div>
          </div>

          <div className="relative pb-6 lg:pb-0">
            <span className="absolute -top-4 right-6 z-10 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink shadow-lg">Force Urbania</span>
            <div className="aspect-[3/2] overflow-hidden rounded-[2rem] bg-ink-2 shadow-[0_50px_80px_-30px_rgba(0,0,0,.55)]">
              <Photo
                id="urbania"
                alt="Force Urbania van for group trips from Chandigarh"
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-full w-full object-cover"
                fallback={<div className="grid h-full place-items-center px-10"><Vehicle kind="van" className="h-40 w-full text-saffron" /></div>}
              />
            </div>
            <span className="absolute -bottom-1 left-6 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ink shadow-lg lg:bottom-6">12–16 seats, push-back</span>
          </div>
        </div>
      </div>

      <div className={`${wrap} relative z-10 -mt-16`}>
        <div id="quick-fare" className="rounded-3xl bg-white p-4 shadow-[0_40px_70px_-35px_rgba(74,15,28,.55)] ring-1 ring-stone/60 sm:p-6">
          <BookingForm compact />
        </div>
      </div>

      <div className={`${wrap} pt-12 pb-4`}>
        <ul className="grid grid-cols-5 gap-2 sm:gap-4">
          {THUMBS.map((t) => (
            <li key={t.id}>
              <a href="#fleet" className="group block text-center">
                <div className="aspect-[3/2] overflow-hidden rounded-xl border-2 border-white bg-snow sm:rounded-2xl sm:border-4 shadow-[0_14px_30px_-18px_rgba(74,15,28,.6)] transition-transform group-hover:-translate-y-1">
                  <Photo id={t.id} alt="" sizes="(min-width: 640px) 200px, 30vw" className="h-full w-full object-cover" fallback={<div className="h-full w-full bg-snow" />} />
                </div>
                <span className="mt-2 block text-xs font-bold sm:text-base">{t.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="book" className="scroll-mt-20 bg-snow pb-20 sm:pb-28">
      <div className={`${wrap} grid gap-10 rounded-3xl bg-ink p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:p-14`}>
        <div className="text-white">
          <h2 className={h2}>Get a fare for your trip</h2>
          <p className="mt-4 max-w-sm text-lg text-white/70">Tell us where you're going. We'll call back with the price.</p>
          <ul className="mt-8 space-y-4 text-[15px]">
            <li><a href={`tel:${BUSINESS.phone}`} className="inline-flex items-center gap-3 font-semibold hover:text-saffron"><PhoneIcon className="size-5 text-saffron" />{BUSINESS.phoneDisplay}</a></li>
            <li><a href={waLink('Hi, I want to book a taxi.')} target="_blank" rel="noopener" className="inline-flex items-center gap-3 font-semibold hover:text-saffron"><WhatsAppIcon className="size-5 text-saffron" />WhatsApp us</a></li>
            <li><a href={`mailto:${BUSINESS.email}`} className="inline-flex items-center gap-3 font-semibold hover:text-saffron"><MailIcon className="size-5 text-saffron" />{BUSINESS.email}</a></li>
          </ul>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}

function Routes() {
  return (
    <section id="routes" className="scroll-mt-20 bg-snow py-20 sm:py-28">
      <div className={wrap}>
        <div className="max-w-xl">
          <h2 className={h2}>Where we drive from {BUSINESS.city}</h2>
          <p className="mt-4 text-lg text-slate">The same car and driver stay with you for the whole trip. Tap a stone to get the fare on WhatsApp.</p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
          {ROUTES.map((r) => (
            <li key={r.to}>
              <a
                href={waLink(`Hi, I need a taxi from ${BUSINESS.city} to ${r.to}. Please share the fare.`)}
                target="_blank" rel="noopener"
                className="group block"
              >
                <div className="milestone mx-auto flex aspect-[4/5] max-w-[180px] flex-col items-center justify-end pb-6 transition-transform duration-200 group-hover:-translate-y-1.5">
                  <span className="condensed text-[1.55rem] font-extrabold leading-none">{r.to}</span>
                  <span className="condensed mt-1 text-5xl font-extrabold leading-none tracking-tight">{r.km}</span>
                  <span className="text-sm font-semibold text-slate">km</span>
                </div>
                <p className="mt-3 text-center text-[15px] font-semibold">{r.hrs}</p>
                <p className="text-center text-sm text-slate">via {r.via}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-slate">Distances and drive times are approximate and change with traffic, weather and stops.</p>
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section id="fleet" className="scroll-mt-20 bg-white pt-16 pb-20 sm:pt-20 sm:pb-28">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={`${h2} max-w-lg`}>Pick a vehicle for your group</h2>
          <p className="max-w-sm text-slate">Every vehicle comes with a driver, is cleaned before pickup and is checked before hill trips.</p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET.map((v) => (
            <li key={v.name} className="flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-[0_20px_40px_-28px_rgba(74,15,28,.45)] ring-1 ring-stone/70">
              <div className="-mx-6 -mt-6 aspect-[3/2] overflow-hidden rounded-t-3xl bg-snow">
                {(() => {
                  const drawing = <div className="grid h-full place-items-center px-8"><Vehicle kind={v.kind} className="h-28 w-full text-saffron" /></div>;
                  return v.photo
                    ? <Photo id={v.photo} alt={PHOTOS[v.photo]?.alt ?? v.name} className="h-full w-full object-cover" fallback={drawing} />
                    : drawing;
                })()}
              </div>
              <p className="mt-5 text-sm font-medium text-slate">{v.type}</p>
              <h3 className="condensed text-[1.75rem] font-extrabold leading-tight">{v.name}</h3>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-[15px]">
                <div><dt className="text-sm text-slate">Seats</dt><dd className="font-semibold">{v.seats}</dd></div>
                <div><dt className="text-sm text-slate">Luggage</dt><dd className="font-semibold">{v.bags}</dd></div>
              </dl>
              <p className="mt-3 flex-1 text-[15px] text-slate">Best for: {v.use.toLowerCase()}</p>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <a href={waLink(`Hi, I want to book a ${v.name}. Please share availability and fare.`)} target="_blank" rel="noopener"
                  className="flex items-center justify-center gap-2 rounded-xl bg-saffron py-3 text-sm font-bold text-ink hover:brightness-105">
                  <WhatsAppIcon className="size-4" /> Get fare
                </a>
                <a href={`tel:${BUSINESS.phone}`} className="flex items-center justify-center gap-2 rounded-xl border-2 border-ink py-2.5 text-sm font-bold hover:bg-ink hover:text-white">
                  <PhoneIcon className="size-4" /> Call
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-maroon py-20 text-white sm:py-28">
      <div className={wrap}>
        <h2 className={`${h2} max-w-xl`}>One call for every kind of trip</h2>
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="border-l-4 border-saffron pl-5">
              <h3 className="condensed text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-white/75">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-snow py-20 sm:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
        <div>
          <h2 className={h2}>Before you book</h2>
          <p className="mt-4 text-slate">
            Other question? Call <a className="font-semibold text-ink underline underline-offset-4" href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>.
          </p>
        </div>
        <div className="divide-y divide-stone border-y border-stone">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronIcon className="size-5 shrink-0 text-slate transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className={`${wrap} flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between`}>
        <div>
          <p className="condensed max-w-md text-4xl font-extrabold leading-[.95] sm:text-5xl">Going somewhere? We'll drive.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2 rounded-xl bg-saffron px-5 py-3.5 font-bold text-ink">
              <PhoneIcon className="size-5" /> {BUSINESS.phoneDisplay}
            </a>
            <a href="#book" className="rounded-xl border-2 border-white/25 px-5 py-3 font-bold hover:border-white">Get a fare</a>
          </div>
        </div>
        <address className="space-y-2 text-[15px] not-italic text-white/70">
          <p className="font-semibold text-white">{BUSINESS.name}</p>
          <p>Serving {BUSINESS.serviceArea}</p>
          <p><a className="hover:text-white" href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a></p>
          <p><a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${BUSINESS.email}`}><MailIcon className="size-4" />{BUSINESS.email}</a></p>
        </address>
      </div>
      <div className="border-t border-white/10">
        <div className={`${wrap} flex flex-col gap-2 py-5 text-sm text-white/60 md:flex-row md:justify-between`}>
          <p>© {new Date().getFullYear()} {BUSINESS.name}, {BUSINESS.city}</p>
          <p className="text-xs">
            Photos via Wikimedia Commons:{' '}
            {Object.values(PHOTOS).map((p, i) => (
              <span key={p.file}>
                {i > 0 && ', '}
                <a className="underline-offset-2 hover:underline" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`} target="_blank" rel="noopener">{p.author}</a> ({p.license})
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-center gap-3 sm:bottom-7 sm:right-6">
      <a
        href={`tel:${BUSINESS.phone}`}
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        className="grid size-14 place-items-center rounded-full bg-saffron text-ink shadow-lg shadow-ink/25 transition-transform hover:scale-105"
      >
        <PhoneIcon className="size-6" />
      </a>
      <a
        href={waLink('Hi, I want to book a taxi.')}
        target="_blank" rel="noopener"
        aria-label="Chat on WhatsApp"
        className="relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-ink/25 transition-transform hover:scale-105"
      >
        <span className="wa-pulse absolute inset-0 rounded-full bg-[#25d366]" aria-hidden="true" />
        <WhatsAppIcon className="relative size-7" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a href="#book" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-saffron focus:px-4 focus:py-2 focus:font-bold">Skip to booking form</a>
      <Header />
      <main>
        <Hero />
        <Fleet />
        <Routes />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
