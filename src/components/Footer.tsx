import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../data/voyajesData';

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t-4 border-gold px-4 md:px-6 pt-10 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link to="/" className="bg-white rounded-md p-2.5 self-start inline-flex">
            <img
              src={BRAND.logo}
              alt="Burzul Voyajes logo"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="font-body text-body-sm text-white/80 max-w-xs">
            {BRAND.tagline}. Thoughtfully planned Kashmir and Ladakh journeys from our local desk
            in Srinagar.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <h3 className="font-title text-title-lg text-white">Quick Links</h3>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-body text-body-sm text-white/85 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <h3 className="font-title text-title-lg text-white">{BRAND.deskHeading}</h3>
          <p className="font-body text-body-sm text-white/85">{BRAND.address}</p>
          <a
            href={BRAND.phonePrimaryHref}
            className="font-body text-body-sm text-white/85 hover:text-gold transition-colors tabular-nums"
          >
            {BRAND.phonePrimary}
          </a>
          <a
            href={BRAND.phoneSecondaryHref}
            className="font-body text-body-sm text-white/85 hover:text-gold transition-colors tabular-nums"
          >
            {BRAND.phoneSecondary}
          </a>
          <a
            href={BRAND.emailHref}
            className="font-body text-body-sm text-white/85 hover:text-gold transition-colors"
          >
            {BRAND.email}
          </a>
        </div>

        <div className="md:col-span-12 md:pt-4 md:border-t md:border-white/15">
          <p className="font-body text-body-sm text-white/75">{BRAND.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
