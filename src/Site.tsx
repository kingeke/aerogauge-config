/** Header and footer shared by the product page and the privacy policy. */
import { base, img, support } from './links'


/** On the home page links are in-page anchors; elsewhere they point back home. */
export function Nav({ home }: { home?: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `${base}#${id}`)
  return (
    <nav className="nav">
      <a className="brand" href={base}>
        <img src={img('icon.png')} alt="" width={36} height={36} />
        <span>AeroGauge</span>
      </a>
      <div className="nav-links">
        <a href={to('features')}>Features</a>
        <a href={home ? '#privacy' : `${base}privacy/`}>Privacy</a>
        <a href={to('faq')}>FAQ</a>
        <a className="nav-cta" href={to('download')}>
          Get the app
        </a>
      </div>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div>
        <a href={base}>Home</a>
        <a href={`${base}privacy/`}>Privacy</a>
        <a href={support}>Support</a>
      </div>
      <p>
        AeroGauge shows GPS ground speed. It is not airspeed, not a certified aviation instrument and not for
        navigation. Google Play is a trademark of Google LLC. App Store is a trademark of Apple Inc.
      </p>
    </footer>
  )
}
