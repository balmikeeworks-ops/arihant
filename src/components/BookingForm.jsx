import { useEffect, useState } from 'react';
import { BUSINESS, FLEET, SHEET_URL, waLink } from '../config';
import { CheckIcon } from './Icons';

const empty = { name: '', phone: '', pickup: '', drop: '', date: '', vehicle: '', message: '', company: '' };

const field =
  'w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-3 text-[15px] text-white placeholder:text-white/40 ' +
  'outline-none transition-colors focus:border-saffron focus:bg-white/10';
const label = 'mb-1.5 block text-[13px] font-medium text-white/70';

const lightField =
  'col-span-2 sm:col-span-1 lg:col-span-1 h-12 w-full rounded-xl border border-stone bg-white px-3.5 text-[15px] text-ink placeholder:text-slate/70 outline-none transition-colors focus:border-maroon';

export default function BookingForm({ compact = false }) {
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [minDate, setMinDate] = useState('');

  useEffect(() => setMinDate(new Date().toISOString().slice(0, 10)), []);

  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (data.company) return; // honeypot: bots fill hidden fields
    const phone = data.phone.replace(/\D/g, '').slice(-10);
    if (data.name.trim().length < 2) return setError('Enter your name.');
    if (phone.length !== 10) return setError('Enter a 10-digit mobile number.');
    if (!data.pickup.trim()) return setError('Enter a pickup location.');
    setError('');

    const payload = { ...data, phone, page: location.href, submittedAt: new Date().toISOString() };
    delete payload.company;

    if (!SHEET_URL) {
      // No sheet connected yet — fall back to WhatsApp so no lead is lost.
      const msg = `Booking request\nName: ${data.name}\nPhone: ${phone}\nFrom: ${data.pickup}\nTo: ${data.drop}\nDate: ${data.date}\nVehicle: ${data.vehicle}\n${data.message}`;
      window.open(waLink(msg), '_blank', 'noopener');
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(payload) });
      setStatus('sent');
      setData(empty);
      window.gtag?.('event', 'generate_lead', { method: 'form' });
    } catch {
      setStatus('error');
    }
  }

  const errId = compact ? 'quick-error' : 'form-error';

  if (status === 'sent' && compact) {
    return (
      <div className="flex flex-wrap items-center gap-3 px-2 py-1.5" role="status" aria-live="polite">
        <span className="grid size-10 place-items-center rounded-full bg-saffron text-ink"><CheckIcon className="size-5" /></span>
        <p className="text-ink"><b>Request sent.</b> We'll call you back with the fare shortly.</p>
        <button type="button" onClick={() => setStatus('idle')} className="ml-auto text-sm font-medium text-slate underline underline-offset-4">Send another</button>
      </div>
    );
  }

  if (compact) {
    return (
      <form onSubmit={onSubmit} noValidate aria-describedby={errId}>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <label className="sr-only" htmlFor="q-name">Your name</label>
          <input id="q-name" className={lightField} value={data.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
          <label className="sr-only" htmlFor="q-phone">Mobile number</label>
          <input id="q-phone" className={lightField} value={data.phone} onChange={set('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder="Mobile number" />
          <label className="sr-only" htmlFor="q-pickup">Pickup</label>
          <input id="q-pickup" className={`${lightField} !col-span-1`} value={data.pickup} onChange={set('pickup')} placeholder="Pickup" />
          <label className="sr-only" htmlFor="q-drop">Drop</label>
          <input id="q-drop" className={`${lightField} !col-span-1`} value={data.drop} onChange={set('drop')} placeholder="Drop" />
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" value={data.company} onChange={set('company')} name="company" />
          <button type="submit" disabled={status === 'sending'} className="h-12 rounded-xl bg-maroon px-6 font-bold text-white hover:bg-ink-2 disabled:opacity-70 col-span-2 lg:col-span-1">
            {status === 'sending' ? 'Sending…' : 'Get my fare'}
          </button>
        </div>
        <p id={errId} role="alert" className="min-h-0 pt-1 text-sm font-medium text-maroon empty:hidden">
          {error || (status === 'error' ? `Couldn't send your request. Call or WhatsApp ${BUSINESS.phoneDisplay}.` : '')}
        </p>
      </form>
    );
  }

  if (status === 'sent') {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center gap-4" role="status" aria-live="polite">
        <span className="grid size-12 place-items-center rounded-full bg-saffron text-ink"><CheckIcon className="size-6" /></span>
        <h3 className="text-2xl font-bold text-white">Request sent</h3>
        <p className="max-w-sm text-white/75">
          We'll call you back with the fare shortly. In a hurry? Call{' '}
          <a className="font-semibold text-saffron underline-offset-4 hover:underline" href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="text-sm font-medium text-white/60 underline underline-offset-4 hover:text-white">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-3.5" aria-describedby="form-error">
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor="f-name" className={label}>Your name</label>
        <input id="f-name" className={field} value={data.name} onChange={set('name')} autoComplete="name" placeholder="Rahul Sharma" />
      </div>
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor="f-phone" className={label}>Mobile number</label>
        <input id="f-phone" className={field} value={data.phone} onChange={set('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder="98765 43210" />
      </div>
      <div className="col-span-1">
        <label htmlFor="f-pickup" className={label}>Pickup</label>
        <input id="f-pickup" className={field} value={data.pickup} onChange={set('pickup')} placeholder="Chandigarh airport" />
      </div>
      <div className="col-span-1">
        <label htmlFor="f-drop" className={label}>Drop</label>
        <input id="f-drop" className={field} value={data.drop} onChange={set('drop')} placeholder="Manali" />
      </div>
      <div className="col-span-1">
        <label htmlFor="f-date" className={label}>Travel date</label>
        <input id="f-date" className={`${field} [color-scheme:dark]`} value={data.date} onChange={set('date')} type="date" min={minDate || undefined} />
      </div>
      <div className="col-span-1">
        <label htmlFor="f-vehicle" className={label}>Vehicle</label>
        <select id="f-vehicle" className={`${field} appearance-none`} value={data.vehicle} onChange={set('vehicle')}>
          <option value="" className="text-ink">Not sure</option>
          {FLEET.map((v) => <option key={v.name} className="text-ink">{v.name}</option>)}
        </select>
      </div>
      <div className="col-span-2">
        <label htmlFor="f-msg" className={label}>Anything else <span className="text-white/60">(optional)</span></label>
        <textarea id="f-msg" rows="2" className={`${field} resize-none`} value={data.message} onChange={set('message')} placeholder="5 people, round trip, 3 days" />
      </div>
      {/* honeypot */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" value={data.company} onChange={set('company')} name="company" />

      <p id="form-error" role="alert" className="col-span-2 min-h-5 text-sm font-medium text-saffron">
        {error || (status === 'error' && `Couldn't send your request. Call or WhatsApp ${BUSINESS.phoneDisplay}.`)}
      </p>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="col-span-2 rounded-xl bg-saffron px-5 py-4 text-base font-bold text-ink transition-[filter,transform] hover:brightness-105 active:scale-[.99] disabled:opacity-70"
      >
        {status === 'sending' ? 'Sending…' : 'Get my fare'}
      </button>
      <p className="col-span-2 text-center text-[13px] text-white/60">We'll call you back with the fare. Your number is only used for this booking.</p>
    </form>
  );
}
