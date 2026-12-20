import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Headphones, Phone, ShieldCheck, X } from 'lucide-react';
import { QUICK_GUIDE_STEPS, STORE_INFO } from '../data/catalog';

export type HelpTab = 'call' | 'trial' | 'guide';

export interface SetupBooking {
  id: string;
  name: string;
  phone: string;
  windowLabel: string;
  topic: string;
  createdAt: string;
}

interface SetupHelpModalProps {
  open: boolean;
  initialTab: HelpTab;
  bookings: SetupBooking[];
  onClose: () => void;
  onSaveBooking: (booking: Omit<SetupBooking, 'id' | 'createdAt'>) => void;
}

const CALL_WINDOWS = [
  'Morning (8am – 12pm)',
  'Afternoon (12pm – 4pm)',
  'Early evening (4pm – 8pm)',
];

const CALL_TOPICS = [
  'Help picking the right phone',
  'Moving contacts & photos from an old phone',
  'Setting up large print & loud speakers',
  'Carrier or SIM card question',
];

export function SetupHelpModal({
  open,
  initialTab,
  bookings,
  onClose,
  onSaveBooking,
}: SetupHelpModalProps) {
  const [tab, setTab] = useState<HelpTab>(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [windowLabel, setWindowLabel] = useState(CALL_WINDOWS[0]);
  const [topic, setTopic] = useState(CALL_TOPICS[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setErrorMsg('');
      setJustSubmitted(false);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter both your name and a phone number we can call.');
      return;
    }
    setErrorMsg('');
    onSaveBooking({
      name: name.trim(),
      phone: phone.trim(),
      windowLabel,
      topic,
    });
    setName('');
    setPhone('');
    setJustSubmitted(true);
  };

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 bg-inverse-surface/45 flex items-center justify-center p-gutter-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="modal-enter w-full max-w-2xl bg-surface text-on-surface border border-outline-variant rounded-lg overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-outline-variant shrink-0">
          <div className="flex flex-col">
            <h2
              id="help-modal-title"
              className="font-headline text-headline-md font-semibold text-on-surface"
            >
              Friendly Help &amp; Setup
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Call us anytime at{' '}
              <a
                href={STORE_INFO.phoneHref}
                className="font-bold text-primary underline underline-offset-2 tabular-nums"
              >
                {STORE_INFO.phoneDisplay}
              </a>{' '}
              · {STORE_INFO.hours}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help window"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div
          className="px-gutter-lg py-gutter-md bg-surface-container-low border-b border-outline-variant flex flex-wrap gap-gutter-sm shrink-0"
          role="tablist"
          aria-label="Help options"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'call'}
            onClick={() => {
              setTab('call');
              setJustSubmitted(false);
            }}
            className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-sm font-label text-label-md font-bold transition-colors cursor-pointer ${
              tab === 'call'
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container'
            }`}
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>Free Setup Call</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'trial'}
            onClick={() => setTab('trial')}
            className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-sm font-label text-label-md font-bold transition-colors cursor-pointer ${
              tab === 'trial'
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container'
            }`}
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>30-Day Home Trial</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'guide'}
            onClick={() => setTab('guide')}
            className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-sm font-label text-label-md font-bold transition-colors cursor-pointer ${
              tab === 'guide'
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Large-Print Guide</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
          {tab === 'call' && (
            <>
              {justSubmitted ? (
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-start gap-gutter-sm">
                    <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-lg font-bold text-on-surface">
                        Your free setup call is booked
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        A real specialist from our support desk will call you during your chosen
                        window. No pressure, and you can stay on the line as long as you need.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setJustSubmitted(false)}
                    className="self-start rounded-full border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-label text-label-md font-bold text-on-surface hover:bg-surface-container cursor-pointer"
                  >
                    Book another call
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Pick a comfortable time and we will call you directly—no waiting on hold.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md font-bold text-on-surface">
                        Your name
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Margaret Ellis"
                        className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md font-bold text-on-surface">
                        Best phone number
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md font-bold text-on-surface">
                        Preferred time
                      </span>
                      <select
                        value={windowLabel}
                        onChange={(e) => setWindowLabel(e.target.value)}
                        className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {CALL_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md font-bold text-on-surface">
                        How can we help?
                      </span>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="rounded border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      >
                        {CALL_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded bg-error-container text-on-error-container px-gutter-md py-gutter-sm font-body text-body-md"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors cursor-pointer"
                    >
                      <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
                      <span className="font-label text-label-lg font-bold">Request free call</span>
                    </button>
                    <span className="font-body text-body-md text-on-surface-variant">
                      Completely free—even before you buy.
                    </span>
                  </div>
                </form>
              )}

              {bookings.length > 0 && (
                <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md font-bold text-on-surface">
                    Your scheduled calls
                  </h3>
                  <div className="flex flex-col gap-gutter-xs">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border border-outline-variant rounded p-gutter-md bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs"
                      >
                        <div className="flex flex-col">
                          <span className="font-title text-title-md font-bold text-on-surface">
                            {booking.name} · <span className="tabular-nums">{booking.phone}</span>
                          </span>
                          <span className="font-body text-body-md text-on-surface-variant">
                            {booking.topic}
                          </span>
                        </div>
                        <span className="font-label text-label-md font-bold text-primary shrink-0">
                          {booking.windowLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {tab === 'trial' && (
            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                Try it at your own kitchen table for 30 full days
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant">
                Every phone and accessory ships with a prepaid return label tucked inside the box.
                If the screen feels too small, the buttons aren&apos;t quite right, or you simply
                change your mind, send it back for a 100% refund.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                <div className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md font-bold text-on-surface">
                    Zero restocking fees
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    You receive every penny back to your original payment method within 3 business
                    days of return.
                  </span>
                </div>
                <div className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md font-bold text-on-surface">
                    Free shipping both ways
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    Orders over ${STORE_INFO.freeShippingThreshold} ship free, and every trial
                    return label is already paid for.
                  </span>
                </div>
                <div className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md font-bold text-on-surface">
                    Keep your phone number
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    All Kindred phones are unlocked, so you can move your existing SIM card back if
                    you ever return a device.
                  </span>
                </div>
                <div className="border border-outline-variant rounded p-gutter-md bg-surface-container-low flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md font-bold text-on-surface">
                    1-year friendly warranty
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    If a speaker, charger, or button acts up within a year, we replace it right away.
                  </span>
                </div>
              </div>
            </div>
          )}

          {tab === 'guide' && (
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h3 className="font-headline text-headline-sm font-semibold text-on-surface">
                  Large-Print Quick Start Booklet (Sample)
                </h3>
                <span className="font-label text-label-md font-bold text-on-surface-variant shrink-0">
                  Included in every box
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Printed in 16-point high-contrast type on thick matte paper that resists glare—easy
                to keep in a kitchen drawer right beside the phone.
              </p>

              <div className="flex flex-col gap-gutter-md pt-gutter-xs">
                {QUICK_GUIDE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border border-outline-variant rounded p-gutter-lg bg-surface-container-low flex items-start gap-gutter-md"
                  >
                    <span className="font-headline text-headline-md font-semibold text-primary tabular-nums shrink-0 leading-none">
                      {item.step}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h4 className="font-title text-title-lg font-bold text-on-surface">
                        {item.title}
                      </h4>
                      <p className="font-body text-body-lg text-on-surface-variant">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
