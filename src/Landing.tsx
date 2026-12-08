import type { ReactNode } from 'react'
import config from './config'

/**
 * Store links. Android comes from the update rules (the Play listing).
 * Set APP_STORE_URL once the iOS app is live, e.g.
 * 'https://apps.apple.com/app/id6842880865'; until then the badge reads "Coming soon".
 */
const PLAY_URL = config.android.updateUrl
const APP_STORE_URL: string | null = null

const base = import.meta.env.BASE_URL
const img = (name: string) => `${base}img/${name}`
const support = 'https://github.com/kingeke/aerogauge-config/issues'

function PlayBadge() {
  return (
    <a className="store" href={PLAY_URL}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#2ee6ff" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
        <path fill="#3dffa8" d="m17.1 8.7-3.3 3.3L3.6 1.8c.2-.1.5-.1.8 0l12.7 6.9Z" />
        <path fill="#ffc14d" d="m17.1 15.3-12.7 6.9c-.3.1-.6.1-.8 0L13.8 12l3.3 3.3Z" />
        <path fill="#ff5c6c" d="M20.4 10.5c.8.5.8 1.6 0 2.1l-3.3 1.8-3.3-3.3 3.3-3.3 3.3 1.8Z" />
      </svg>
      <span>
        <small>Get it on</small>
        Google Play
      </span>
    </a>
  )
}

function AppStoreBadge() {
  const inner = (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 .1-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4Z"
        />
      </svg>
      <span>
        <small>{APP_STORE_URL ? 'Download on the' : 'Coming soon to the'}</small>
        App Store
      </span>
    </>
  )
  return APP_STORE_URL ? (
    <a className="store" href={APP_STORE_URL}>
      {inner}
    </a>
  ) : (
    <span className="store soon" aria-disabled="true">
      {inner}
    </span>
  )
}

function Stores() {
  return (
    <div className="stores">
      <PlayBadge />
      <AppStoreBadge />
    </div>
  )
}

function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className ?? ''}`}>
      <img src={img(src)} alt={alt} loading="lazy" width={640} height={1391} />
    </div>
  )
}

function Feature({
  kicker,
  title,
  children,
  shot,
  alt,
  flip,
}: {
  kicker: string
  title: string
  children: ReactNode
  shot: string
  alt: string
  flip?: boolean
}) {
  return (
    <section className={`feature ${flip ? 'flip' : ''}`}>
      <div className="feature-text">
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
        {children}
      </div>
      <Phone src={shot} alt={alt} />
    </section>
  )
}

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'Does it work in flight mode, without internet?',
    a: 'Yes. GPS keeps working in flight mode on most phones, and speed, altitude, distance, progress and arrival time are all worked out on the phone. 5,000+ airports and 34,000+ cities are built in, so you can plan a journey offline too. Maps need a connection unless you have added a MapTiler key, in which case the route map is saved for offline use while you travel.',
  },
  {
    q: 'Is this the plane’s airspeed or altitude?',
    a: 'No. AeroGauge shows GPS ground speed, how fast you are moving over the ground, which is usually what passengers want to know. GPS altitude is not the altitude the pilots fly by. AeroGauge is not a certified aviation instrument and is not for navigation.',
  },
  {
    q: 'Why does the speed sometimes show “– – –”?',
    a: 'AeroGauge never guesses. When the GPS signal is lost, stale or too inaccurate, it hides the number instead of showing a wrong one. Sitting near a window helps; the GPS signal screen tells you how good the fix is and how it has changed during your trip.',
  },
  {
    q: 'Is it only for flights?',
    a: 'No. It works for any journey: trains, cars, coaches, boats and ferries. Switch between km/h, mph and knots, and between metres and feet.',
  },
  {
    q: 'Do I need an account? Is there a subscription?',
    a: 'No account and no subscription. It is a one-time purchase with no ads.',
  },
  {
    q: 'Which devices does it run on?',
    a: 'Android phones and iPhones (iPad models with GPS also work). The device needs real GPS hardware: Wi-Fi-only tablets and laptops can’t measure speed in the air.',
  },
]

export default function Landing() {
  return (
    <>
      <nav className="nav">
        <a className="brand" href={base}>
          <img src={img('icon.png')} alt="" width={36} height={36} />
          <span>AeroGauge</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#privacy">Privacy</a>
          <a href="#faq">FAQ</a>
          <a className="nav-cta" href="#download">
            Get the app
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-text">
          <div className="pill">
            <span className="dot" /> GPS ground speed · works offline
          </div>
          <h1>
            How fast are you <em>really</em> going?
          </h1>
          <p className="lede">
            AeroGauge turns your phone into a precise speedometer and journey tracker for the window seat. See
            your ground speed, altitude, progress and arrival time on any flight, train or road trip, even in
            flight mode.
          </p>
          <Stores />
          <p className="fine">One-time purchase · No ads · No account</p>
        </div>
        <div className="hero-phones">
          <Phone src="gauge.webp" alt="AeroGauge speedometer showing 838 km/h at 36,122 ft" className="front" />
          <Phone src="map.webp" alt="Live map of a Berlin to Barcelona flight" className="back" />
          <div className="chip chip-route" aria-hidden="true">
            <span className="rec" /> BER → BCN <b>42%</b>
          </div>
          <div className="chip chip-eta" aria-hidden="true">
            <small>Arrival</small>7:37 PM
          </div>
        </div>
      </header>

      <section className="stats" aria-label="At a glance">
        <div>
          <b>km/h · mph · kn</b>
          <span>Your units, one tap</span>
        </div>
        <div>
          <b>5,000+ airports</b>
          <span>Built in, searchable offline</span>
        </div>
        <div>
          <b>34,000+ cities</b>
          <span>For trains, roads and ferries</span>
        </div>
        <div>
          <b>0 bytes</b>
          <span>of your location sent anywhere</span>
        </div>
      </section>

      <main id="features">
        <Feature
          kicker="Speedometer"
          title="Your speed, big and clear."
          shot="digital.webp"
          alt="Digital speed display with a journey in progress"
        >
          <p>
            Big, glanceable ground speed with altitude, heading and your top speed of the trip. Shown here as
            plain numbers; switch to the cockpit-style gauge with one tap.
          </p>
          <ul className="ticks">
            <li>Speed in km/h, mph or knots</li>
            <li>GPS altitude, true track and compass direction</li>
            <li>Readings are filtered and smoothed, never invented</li>
          </ul>
        </Feature>

        <Feature
          kicker="Journeys"
          title="Know exactly how far you have left."
          shot="journey.webp"
          alt="Journey screen: 42% complete, 873 km to go, arrival 7:36 PM"
          flip
        >
          <p>
            Pick your destination airport or city and AeroGauge shows the distance remaining, time left and a
            live arrival estimate based on how fast you are actually moving, in your local time.
          </p>
          <ul className="ticks">
            <li>Keeps tracking with the screen off</li>
            <li>Start mid-flight and the numbers still make sense</li>
            <li>Every trip saved to your history</li>
          </ul>
        </Feature>

        <Feature
          kicker="Live map"
          title="Watch your route draw itself."
          shot="map.webp"
          alt="Full-screen map with route, speed, altitude and arrival time"
        >
          <p>
            A full-screen map with your track coloured by GPS quality, the great-circle line to your
            destination and every number you care about at the bottom. Flip to 3D for the view from above.
          </p>
        </Feature>

        <Feature
          kicker="Signal"
          title="Honest about what GPS can see."
          shot="signal.webp"
          alt="GPS signal breakdown and altitude graph for the trip"
          flip
        >
          <p>
            Planes are tricky for GPS. AeroGauge tells you how good the fix is right now, and after the trip it
            shows where the signal was strong and where it dropped out, next to your altitude profile.
          </p>
          <ul className="ticks">
            <li>Live accuracy in metres</li>
            <li>Signal history by altitude</li>
            <li>Tips for getting a better fix</li>
          </ul>
        </Feature>

        <Feature
          kicker="Weather"
          title="Know what is waiting when you land."
          shot="altitude_weather.webp"
          alt="Altitude graph and weather at departure and arrival airports"
        >
          <p>
            Temperature, conditions, wind and visibility at your departure and destination, timed for your
            arrival. Only the airport’s position is used, never yours.
          </p>
        </Feature>
      </main>

      <section className="video">
        <video
          src={img('promo.mp4')}
          poster={img('promo-poster.webp')}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label="AeroGauge in action"
        />
      </section>

      <section className="privacy" id="privacy">
        <div className="shield" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
              d="M12 2.8 4.5 5.6v5.6c0 4.6 3.1 8.6 7.5 10 4.4-1.4 7.5-5.4 7.5-10V5.6L12 2.8Z"
            />
            <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="m8.6 12 2.4 2.4 4.4-4.6" />
          </svg>
        </div>
        <h2>Your trips stay on your phone.</h2>
        <p>
          Your location, journeys and saved places are stored only on your device. There is no account to make,
          no ads, and nothing to sync. We never see where you go.
        </p>
        <a href={`${base}privacy/`}>Read the privacy policy →</a>
      </section>

      <section className="faq" id="faq">
        <h2>Questions</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="final" id="download">
        <img src={img('icon.png')} alt="" width={88} height={88} />
        <h2>Ready for your next window seat?</h2>
        <p>Install before you board: everything you need works offline.</p>
        <Stores />
      </section>

      <footer className="foot">
        <div>
          <a href={`${base}privacy/`}>Privacy</a>
          <a href={support}>Support</a>
        </div>
        <p>
          AeroGauge shows GPS ground speed. It is not airspeed, not a certified aviation instrument and not for
          navigation. Google Play is a trademark of Google LLC. App Store is a trademark of Apple Inc.
        </p>
      </footer>
    </>
  )
}
